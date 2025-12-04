import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.scss']
})
export class ChatbotComponent {
  messages: { from: 'user' | 'ai'; text: string }[] = [];
  userInput = '';

  constructor(private router: Router) {}

  sendMessage() {
    if (!this.userInput.trim()) return;

    const userMsg = this.userInput;
    this.messages.push({ from: 'user', text: userMsg });
    this.userInput = '';

    // Get AI response
    const aiResponse = this.getLocalAIResponse(userMsg);
    this.messages.push({ from: 'ai', text: aiResponse });
  }

  getLocalAIResponse(message: string): string {
    message = message.toLowerCase();

    if (message.includes('hello') || message.includes('hi')) {
      return 'Hello! How can I help you today?';
    } else if (message.includes('your name')) {
      return 'I am your local AI assistant!';
    } else if (message.includes('time')) {
      return `The current time is ${new Date().toLocaleTimeString()}`;
    } else if (message.includes('date')) {
      return `Today is ${new Date().toLocaleDateString()}`;
    } else if (message.includes('bye')) {
      return 'Goodbye! Talk to you later!';
    }

    return "Sorry, I don't understand that. Can you try something else?";
  }

  goHome() {
    this.router.navigate(['/home']); // navigate to home
  }
}
