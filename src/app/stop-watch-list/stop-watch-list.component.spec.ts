import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StopWatchListComponent } from './stop-watch-list.component';

describe('StopWatchListComponent', () => {
  let component: StopWatchListComponent;
  let fixture: ComponentFixture<StopWatchListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StopWatchListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StopWatchListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
