import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacteurComponent } from './facteur.component';

describe('FacteurComponent', () => {
  let component: FacteurComponent;
  let fixture: ComponentFixture<FacteurComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FacteurComponent]
    });
    fixture = TestBed.createComponent(FacteurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
