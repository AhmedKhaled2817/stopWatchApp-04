import { Component, OnDestroy, OnInit } from '@angular/core';
import { StopWatchState } from '../stop-watch-state';

@Component({
  selector: 'app-stop-watch-list',
  standalone: false,
  templateUrl: './stop-watch-list.component.html',
  styleUrls: ['./stop-watch-list.component.scss']
})
export class StopWatchListComponent {

  stopWatch:StopWatchState={
    timeWithSecond:0,
    isRunning:false,
    timerId:null,
  };

  laps:number[]=[];

  toggleStartStop(){
    (this.stopWatch.isRunning)? this.stop() : this.start();
  }

  private start(){
    this.stopWatch.isRunning=true;
    this.stopWatch.timerId=setInterval(()=>{
      this.stopWatch.timeWithSecond+=0.1;
    },100);
  }

  private stop(){
    this.stopWatch.isRunning=false;
    clearInterval(this.stopWatch.timerId);
    this.stopWatch.timerId=null;
  }
  public reset(){
    this.stopWatch.isRunning=false;
    this.stopWatch.timeWithSecond=0;
    clearInterval(this.stopWatch.timerId);
    this.stopWatch.timerId=null;
  }

  public addLap(){
    if(this.stopWatch.timeWithSecond>0){
      this.laps.push(this.stopWatch.timeWithSecond);
    }
  }

  public clearLaps(){
    this.laps=[];
  }
}
