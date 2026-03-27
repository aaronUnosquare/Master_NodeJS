# Core Modules

- Core Moduels
- http => Lauhches a server, send requests, and handle responses
- https => Secure version of http
- fs => File system operations
- path => File and directory path manipulations
- os => Operating system-related utility methods

# Node.js Program Lifecycle

- node app.js
- Start Script
- Parse Code, Register variables & Functions
- Event Loop
  - Keeps on running as long as there are event listeners registered
- process.exit

# Single Thread, Event Loop & Blocking Code

- Event Loop: Handle Event Callbacks
- Worker Pool: Do the Heavy lifting
  - Different Thread(s)!

## Event Loop

- Timers
  - Execute setTimeout setInterval Callbacks.
- Pending Callbacks
  - Execute I/O related Callbacks that were deferred
    - Input & Output: Disk & Network Operations (~Blocking operations)
- Poll
  - Retrieve new I/O events, execute their callbacks
  - Jump to Timer Execution
  - Or defer execution
- Check
  - Execute setImmediate() callbacks
- Close Callbacks
  - Execute all 'close' event callbacks
