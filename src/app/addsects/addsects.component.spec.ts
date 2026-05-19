import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddsectsComponent } from './addsects.component';

describe('AddsectsComponent', () => {
  let component: AddsectsComponent;
  let fixture: ComponentFixture<AddsectsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddsectsComponent]
    });
    fixture = TestBed.createComponent(AddsectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
