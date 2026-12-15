export const questions = [
  { id: 1, topic: "signs", text: "What does a red octagonal sign mean?", options: ["Give way", "Stop completely", "No parking", "Slow down"], answer: 1 },
  { id: 2, topic: "signs", text: "A triangular sign with a red border usually means:", options: ["Warning", "Mandatory instruction", "Information", "End of restriction"], answer: 0 },
  { id: 3, topic: "signs", text: "A round blue sign usually gives:", options: ["A warning", "A prohibition", "A mandatory instruction", "Directions"], answer: 2 },
  { id: 4, topic: "rules", text: "At an unmarked crossroads, you should normally give way to traffic from the:", options: ["Left", "Right", "Larger road", "Nobody"], answer: 1 },
  { id: 5, topic: "rules", text: "When may you overtake on the right?", options: ["Never", "When the vehicle ahead is turning left", "On any straight road", "Only at night"], answer: 1 },
  { id: 6, topic: "rules", text: "A flashing amber traffic light means:", options: ["Stop", "Go faster", "Proceed with caution", "Light is broken, ignore it"], answer: 2 },
  { id: 7, topic: "safety", text: "In good conditions, a safe following distance is at least:", options: ["1 second", "2 seconds", "5 metres", "One car length"], answer: 1 },
  { id: 8, topic: "safety", text: "On a wet road, your stopping distance is:", options: ["The same", "Shorter", "Longer", "Unaffected by speed"], answer: 2 },
  { id: 9, topic: "safety", text: "Who must wear a seatbelt where fitted?", options: ["Only the driver", "Front seat passengers", "Everyone in the car", "Only children"], answer: 2 }
];

export const topics = [...new Set(questions.map(q => q.topic))];
