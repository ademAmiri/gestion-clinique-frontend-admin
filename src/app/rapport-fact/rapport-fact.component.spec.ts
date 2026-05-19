import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RapportFactComponent } from './rapport-fact.component';

describe('RapportFactComponent', () => {
  let component: RapportFactComponent;
  let fixture: ComponentFixture<RapportFactComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RapportFactComponent]
    });
    fixture = TestBed.createComponent(RapportFactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
