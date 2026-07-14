// Constructor function that creates a PersonalAssistant object.
// Each assistant has a name, tasks list, and mood.
function PersonalAssistant(name) {
  // "this" refers to the specific assistant object being created.
  this.name = name;

  // Stores tasks as an array of strings.
  this.tasks = [];

  // Stores the current mood of the assistant.
  this.mood = "productive";
}

// Adds a new task to the assistant's task list.
PersonalAssistant.prototype.addTask = function(task) {

  // Adds the task to the end of the tasks array.
  this.tasks.push(task);

  console.log("Added task:", task);
};


// Completes the first task and removes it from the list.
PersonalAssistant.prototype.completeTask = function() {

  // Checks if there are tasks available.
  if (this.tasks.length > 0) {

    // Removes the first task from the array.
    let completedTask = this.tasks.shift();

    console.log("Completing task:", completedTask);

  } else {
    console.log("No tasks left!");
  }
};


// Displays the assistant's current mood.
PersonalAssistant.prototype.reportMood = function() {

  console.log("Mood:", this.mood);
};