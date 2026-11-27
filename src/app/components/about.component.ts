import { Component, ElementRef, HostListener, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../services/portfolio.service';
import { PortfolioData } from '../models/portfolio.model';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit {
  private portfolioService = inject(PortfolioService);
  portfolioData?: PortfolioData;
  videoOpen = false;
  readonly videoSource = 'assets/videos/presentation.mp4';

  @ViewChild('presentationVideo') presentationVideo?: ElementRef<HTMLVideoElement>;

  ngOnInit(): void {
    this.portfolioService.getPortfolioData().subscribe(data => {
      this.portfolioData = data;
    });
  }

  openVideo(): void {
    this.videoOpen = true;
    document.body.classList.add('video-is-open');
    setTimeout(() => {
      this.presentationVideo?.nativeElement.play().catch(() => {});
    });
  }

  closeVideo(): void {
    const video = this.presentationVideo?.nativeElement;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    this.videoOpen = false;
    document.body.classList.remove('video-is-open');
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.videoOpen) {
      this.closeVideo();
    }
  }
}
