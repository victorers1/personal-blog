---
title: 'Go Language'
description: "The only way to GO, is to GO"
date: 2025-04-23
---

## Main points

1. Statically and Strongly Typed
1. Fast compilation
1. Built in Concurrency
1. Pass by value (copy) by default
1. Pointers
1. Garbage collector included

## Basic concepts

- `main` as entry point

- Package: a folder with GO files

- Module: a collection of Packages

- Hello world:

```go
package main

import "fmt"

func main() {
    fmt.Print("Hello world\n")
}
```

## Data types

```go
var myInt8 int8 = -128                         // to 127
var myInt16 int16 = -32_768                    // to 32_767
var myInt32 int32 = -2_147_483_648             // to 2_147_483_647
var myInt64 int64 = -9_223_372_036_854_775_808 // to 9_223_372_036_854_775_807
var myInt int = 42                             // equals to int32 in 32-bits archs; equals to int64 in 64-bits archs

var myUInt8 uint8 = 0   // to 255
var myUInt16 uint16 = 0 // to 65_535
var myUInt32 uint32 = 0 // to 4_294_967_295
var myUInt64 uint64 = 0 // to 18_446_744_073_709_551_615
var myUInt uint = 42    // equals to uint32 in 32-bits archs; equals to uint64 in 64-bits archs

var myFloat32 float32 = -1.18e-38 // approximately ±1.18e-38 until ±3.40e+38
var myFloat64 float64 = -2.23e-308 // approximately ±2.23e-308 until ±1.80e+308

var myString string = "a normal string"

var myBool bool = true

type Task struct {
    ID int
    Title string
    Done bool
}
```

## Variables

Use `var` or `const` to declare variables and constants.

When a value is not defined, it's attributed an "zero value" corresponding to the type:

- `int`, `int8` – `int64`, `uint` – `uint64`, `uintptr`, `byte`, `rune`: 0
- `float32`, `float64`: 0.0
- `complex64`, `complex128`: 0 + 0i
- `bool`: false
- `string`: "" (empty string)
- pointers (`*T`): `nil`
- Slices (`[]T`): `nil`
- Maps (`map[K]V`): `nil`
- Channels (`chan T`): `nil`
- Functions (`func(...)`): `nil`
- Interfaces (`any` / `interface{}`): `nil`

```go
var x string // declares an string with zero value: ""

x = 20 // ERROR: cannot use integer as string

x = "string" // attributes value to existing variable

x:= "string2" // ERROR: cannot redeclare existing variable

y:= 20 // declares 'y' of inferred type int

const pi = 3.14 // declares and attributes float constant

pi = 42 // ERROR: cannot modify constants
```

Compiler do not let you forget unused values, everything declared must be used.

## Functions

- Visibility: functions in UpperCase are exported (public) to other packages, while lowerCase remain private to the package
- Pass by Value: all arguments in GO are passed by value (copied). To modify the original variable, pass a pointer (e.g. *int).
- No Default Params or Overloading: GO does not support default values for params or defining multiple functions with the same name and different signatures

General structure:

```go
// with named params, single return type
func functionName(param1 type, param2 type) returnType {
    // body
    return value
}
```

Syntax possibilities:

1. Params types can be explicit or inferred
1. Params can be variadic (... operator)
1. Functions can have multiple return types
1. Return types can be named or unnamed

```go
// explicit type params, multiple unnamed return types
func divide(a float64, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("division by zero")
    }
    return a / b, nil
}

// inferred type params, multiple named return types
func swap(a, b int) (first, second int) {
    first = b
    second = a
    return // returns 'first' and 'second'
}

// variadic functions: accepts zero or more arguments of the same type
func sum(nums ...int) int {
    total := 0
    for _, n := range nums {
        total += n
    }
    return total
}
```

Anonymous functions: they can be defined inline without a name, assigned to variables or immediately invoked.

```go
func main() {
    greet := func(name string) {
        fmt.Println("Hello ", name)
    }
    greet("Bob")
}
```

Methods (Receiver functions): placing a parameter in between `func` and the function name binds the function t oa specific type as a method.

```go
struct User {
    First string
    Last string
}

// this function is a method of the 'User' struct
func (u User) FullName() string {
    return u.First + " " + u.Last
}
```

## Structs

GO has no classes. New types are defined like this:

```go

// structs do not contain functions
type Store struct {
    mu     sync.RWMutex
    tasks  map[int]Task
    nextID int
}
```

Methods are common functions with receivers. Receivers are declared between the `func` and the functions name.

```go
func (s *Store) Create(in taskInput) Task { ... }
//    ^^^^^^^^^ receiver: "this function belongs to *Store"
```

Constructor function:
