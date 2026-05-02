import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Quote } from '../quote';


@Component({
  selector: 'app-random-quote-generator',
  imports: [CommonModule, FormsModule],
  templateUrl: './random-quote-generator.html',
  styleUrl: './random-quote-generator.scss',
})
export class RandomQuoteGeneratorComponent {
  categories = ['Inspiration', 'love', 'funny'];
  selectedCategory: string = 'Inspiration';
  currentQuote: Quote | null = null;

  showFavorites = false;

  quotes: Quote[] = [
    {text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs', category: 'Inspiration', isFavorite: false},
    {text: 'In the middle of every difficulty lies opportunity.', author: 'Albert Einstein', category: 'Inspiration', isFavorite: false},
    {text: 'The best way to predict the future is to invent it.', author: 'Alan Kay', category: 'Inspiration', isFavorite: false},
    {text: 'Your time is limited, so don\'t waste it living someone else\'s life.', author: 'Steve Jobs', category: 'Inspiration', isFavorite: false},
    {text: 'The only limit to our realization of tomorrow will be our doubts of today.', author: 'Franklin D. Roosevelt', category: 'Inspiration', isFavorite: false},
  
    { text: 'Why so serious?', author: 'Joker', category: 'funny', isFavorite: false },
    { text: 'I am not lazy, I am on energy saving mode.', author: 'Unknown', category: 'funny', isFavorite: false },
    { text: 'I need 6 months of vacation, twice a year.', author: 'Unknown', category: 'funny', isFavorite: false },

    { text: 'Love is all you need.', author: 'Beatles', category: 'love', isFavorite: false },
    { text: 'You are my sunshine.', author: 'Unknown', category: 'love', isFavorite: false },
    { text: 'Love is not finding someone to live with, it is finding someone you cannot live without.', author: 'Unknown', category: 'love', isFavorite: false },
  ];

  categoryChanged(category: string) {
    this.selectedCategory = category;
  }
  getFavoriteCount(category: string) {
  return this.quotes.filter(q => q.category === category && q.isFavorite).length;
}
  generateQuote() {
    const filtered = this.quotes.filter(quote => quote.category === this.selectedCategory);
    const randomIndex = Math.floor(Math.random() * filtered.length);
    this.currentQuote = filtered[randomIndex];
  }
  get favoritesbyCategory() {
    return this.categories.map (cat => ({
      category: cat,
      count: this.quotes.filter(q => q.category === cat && q.isFavorite).length
    })
    );
  }
}