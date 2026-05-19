import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddsectComponent } from './addsect.component';

describe('AddsectComponent', () => {
  let component: AddsectComponent;
  let fixture: ComponentFixture<AddsectComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddsectComponent]
    });
    fixture = TestBed.createComponent(AddsectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
