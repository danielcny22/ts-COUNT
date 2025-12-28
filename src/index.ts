const readline = require('readline');

// Initialize readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Counter state - starts at 0
let count = 0;

// Function to prompt user and handle their input
function promptUser(): void {
  rl.question('Enter a command (help for commands): ', (input: string) => {
    // Trim whitespace and convert to lowercase for easier matching
    const command = input.trim().toLowerCase();

  // Handle different commands
  switch (command) {
    case '+':
    case 'inc':
      // Increment the counter
      count++;
      console.log(`Count incremented to: ${count}`);
      promptUser(); // Continue the loop
      break;

    case '-':
    case 'dec':
      // Decrement the counter
      count--;
      console.log(`Count decremented to: ${count}`);
      promptUser(); // Continue the loop
      break;

    case 'reset':
      // Reset counter to 0
      count = 0;
      console.log('Count reset to: 0');
      promptUser(); // Continue the loop
      break;

    case 'show':
      // Display current count
      console.log(`Current count: ${count}`);
      promptUser(); // Continue the loop
      break;

    case 'help':
      // Display available commands
      console.log('\nAvailable commands:');
      console.log('  + or inc    - Increment the counter');
      console.log('  - or dec    - Decrement the counter');
      console.log('  reset       - Reset counter to 0');
      console.log('  show        - Display current count');
      console.log('  help        - Show this help message');
      console.log('  quit or q   - Exit the program\n');
      promptUser(); // Continue the loop
      break;

    case 'quit':
    case 'q':
      // Exit cleanly
      console.log('Goodbye!');
      rl.close();
      break;

    default:
      // Unknown command - show helpful message
      if (command === '') {
        console.log('Please enter a command. Type "help" for available commands.');
      } else {
        console.log(`Unknown command: "${input}". Type "help" for available commands.`);
      }
      promptUser(); // Continue the loop
      break;
  }
});
}

// Start the program
console.log('Welcome to the Counter CLI!');
console.log('Type "help" to see available commands.\n');
promptUser();

