
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ Import CommonModule

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  standalone: true,
  imports: [CommonModule] // ✅ Add CommonModule here
})
export class AppComponent {
  quotes: string[] = [
    "The best way to predict the future is to invent it.",
    "Life is 10% what happens to us and 90% how we react to it.",
    "An unexamined life is not worth living.",
    "Your time is limited, so don’t waste it living someone else’s life.",
    "Success usually comes to those who are too busy to be looking for it.",
    "The best way to predict the future is to invent it.",
  "Life is 10% what happens to us and 90% how we react to it.",
  "An unexamined life is not worth living.",
  "Your time is limited, so don’t waste it living someone else’s life.",
  "Success usually comes to those who are too busy to be looking for it.",
  "Do what you can, with what you have, where you are.",
  "You miss 100% of the shots you don’t take.",
  "Whether you think you can or you think you can’t, you’re right.",
  "The mind is everything. What you think you become.",
  "Strive not to be a success, but rather to be of value.",
  "The only way to do great work is to love what you do.",
  "Don’t count the days, make the days count.",
  "The journey of a thousand miles begins with one step.",
  "Believe you can and you’re halfway there.",
  "Act as if what you do makes a difference. It does.",
  "Happiness is not something ready made. It comes from your own actions.",
  "The only limit to our realization of tomorrow will be our doubts of today.",
  "Do not wait; the time will never be ‘just right.’",
  "It always seems impossible until it’s done.",
  "Fall seven times and stand up eight.",
  "The best revenge is massive success.",
  "If opportunity doesn’t knock, build a door.",
  "Everything you’ve ever wanted is on the other side of fear.",
  "Don’t watch the clock; do what it does. Keep going.",
  "The harder you work for something, the greater you’ll feel when you achieve it.",
  "Dream bigger. Do bigger.",
  "Don’t stop when you’re tired. Stop when you’re done.",
  "Little things make big days.",
  "It’s going to be hard, but hard does not mean impossible.",
  "Sometimes we’re tested not to show our weaknesses, but to discover our strengths.",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "Success doesn’t just find you. You have to go out and get it.",
  "The key to success is to focus on goals, not obstacles.",
  "Dream it. Wish it. Do it.",
  "Sometimes later becomes never. Do it now.",
  "Don’t wait for opportunity. Create it.",
  "The harder the battle, the sweeter the victory.",
  "Dreams don’t work unless you do.",
  "Don’t be afraid to give up the good to go for the great.",
  "Success is not in what you have, but who you are.",
  "Believe in yourself and all that you are.",
  "Push beyond your limits.",
  "Be so good they can’t ignore you.",
  "The difference between ordinary and extraordinary is that little extra.",
  "Great minds discuss ideas; average minds discuss events; small minds discuss people.",
  "Change your thoughts and you change your world.",
  "Hustle in silence and let your success make the noise.",
  "Opportunities don’t happen. You create them.",
  "Don’t let yesterday take up too much of today.",
  "Failure is not the opposite of success; it’s part of success."
  ];

  currentQuote: string = this.quotes[0];
  quoteBgColor: string = this.getRandomColor();
  backgroundGradient: string = this.getRandomGradient();

  getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * this.quotes.length);
    this.currentQuote = this.quotes[randomIndex];
    this.quoteBgColor = this.getRandomColor();
    this.backgroundGradient = this.getRandomGradient();
  }

  copyQuote() {
    navigator.clipboard.writeText(this.currentQuote)
      .then(() => alert("Quote copied!"))
      .catch(err => console.error("Failed to copy:", err));
  }

  getRandomColor(): string {
    const r = Math.floor(Math.random() * 156) + 100;
    const g = Math.floor(Math.random() * 156) + 100;
    const b = Math.floor(Math.random() * 156) + 100;
    return `rgb(${r}, ${g}, ${b})`;
  }

  getRandomGradient(): string {
    const colors = Array.from({ length: 2 }, () => this.getRandomColor());
    return `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`;
  }
}
