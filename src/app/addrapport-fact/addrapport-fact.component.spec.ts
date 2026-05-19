import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddrapportFactComponent } from './addrapport-fact.component';

describe('AddrapportFactComponent', () => {
  let component: AddrapportFactComponent;
  let fixture: ComponentFixture<AddrapportFactComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddrapportFactComponent]
    });
    fixture = TestBed.createComponent(AddrapportFactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
