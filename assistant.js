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