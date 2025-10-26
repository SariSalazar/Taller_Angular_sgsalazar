import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { SeriesService } from '../series.service';

@Component({
  selector: 'app-series-list',
  templateUrl: './series-list.component.html',
  styleUrls: ['./series-list.component.css']
})
export class SeriesListComponent implements OnInit {
  series: Serie[] = [];
  selectedSerie: Serie | null = null;
  totalSeasons: number = 0;

  constructor(private seriesService: SeriesService) { }

  ngOnInit(): void {
    this.getSeries();
  }

  getSeries(): void {
    this.seriesService.getSeries().subscribe(data => {
      this.series = data;
      this.totalSeasons = this.getSeasonsAverage();
    });
  }

  onSelect(serie: Serie): void {
    this.selectedSerie = serie;
  }

  getSeasonsAverage(): number {
    if (this.series.length === 0) {
      return 0;
    }
    
    let totalSeasons = 0;
    for (let i = 0; i < this.series.length; i++) {
      totalSeasons = totalSeasons + this.series[i].seasons;
    }
    
    let result = totalSeasons / this.series.length;
    return result;
  }
}
