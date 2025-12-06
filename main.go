// Author: Miles Aube
// Version: 1.0.0
// Date: 2025-12-06
// Fileoverview: This program prints a 10 by 10 grid of X's


package main

import "fmt"

func main() {
    // Output title
    fmt.Println("10 by 10 Grid of X's:")

    // Loop through 10 rows
    for row := 1; row <= 10; row++ {
        line := "" // reset row each time

        // Loop through 10 columns
        for col := 1; col <= 10; col++ {
            line += "X "
        }

        // Print completed row
        fmt.Println(line)
    }

    fmt.Println("\nDone.")
}