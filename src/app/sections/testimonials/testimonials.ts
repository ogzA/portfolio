import { Component, signal } from '@angular/core';

interface Testimonial {
  text: string;
  author: string;
}

@Component({
  imports: [],
  selector: 'app-testimonials',
  styleUrl: './testimonials.scss',
  templateUrl: './testimonials.html',
})
export class Testimonials {
  testimonials: Testimonial[] = [
    {
      text: 'Oguz impresses with a remarkable depth of technical knowledge that he consistently brings to his work. Especially when it comes to Git, I was able to learn a great deal from him. With his structured and confident approach, he resolves even complex challenges—both his own and those across the team—with apparent ease. His enthusiasm for development is unmistakable and is directly reflected in the high quality of his results. You can rely on him in every respect—a true all-rounder who enriches any team.',
      author: 'Ron Ellrich - Frontend Developer',
    },
    {
      text: 'Oguz built key parts of our project Join: contact management, the Supabase connection, and sign-up and login with validation. Even on complex tasks, he reliably delivered well-thought-out solutions and clean code. Whenever we got stuck, he was a great help with debugging. What I value most is his calm and empathetic nature: even under pressure, he kept the overview and helped the team stay focused on our goal.',
      author: 'Sven Apel - Developer Akademie - Frontend Developer',
    },
  ];

  // Last and first item are cloned at the edges, so there is always a card on both sides
  slides = [
    this.testimonials[this.testimonials.length - 1],
    ...this.testimonials,
    this.testimonials[0],
  ];

  activeIndex = signal(0);

  next() {
    this.activeIndex.update((index) => (index + 1) % this.testimonials.length);
  }

  previous() {
    this.activeIndex.update(
      (index) => (index - 1 + this.testimonials.length) % this.testimonials.length,
    );
  }

  goTo(index: number) {
    this.activeIndex.set(index);
  }
}
