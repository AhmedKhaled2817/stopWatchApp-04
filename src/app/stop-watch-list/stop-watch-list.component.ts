import { Component, OnDestroy, OnInit, Renderer2 } from '@angular/core';
import { StopWatchState } from '../stop-watch-state';

@Component({
  selector: 'app-stop-watch-list',
  standalone: false,
  templateUrl: './stop-watch-list.component.html',
  styleUrls: ['./stop-watch-list.component.scss']
})
export class StopWatchListComponent implements OnInit, OnDestroy{

  private KeyListener!: () => void;

  constructor( private render:Renderer2){}

  ngOnInit(): void {
    this.KeyListener=this.render.listen('window','keydown',(e:KeyboardEvent)=>{
      switch(e.code){
        case 'Space':
          e.preventDefault();
          this.toggleStartStop();
          break;
          case 'KeyL':
            this.addLap();
            break;
            case 'KeyR':
              this.reset();
              break;
              case 'KeyC':
                this.clearLaps();
                break;
                case 'KeyS':
                  this.stop();
                  break;
      }
    })
  }

  ngOnDestroy(): void {
    if(this.KeyListener){
      this.KeyListener();
    }
  }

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
