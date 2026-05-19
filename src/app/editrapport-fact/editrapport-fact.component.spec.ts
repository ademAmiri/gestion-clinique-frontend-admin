import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditrapportFactComponent } from './editrapport-fact.component';

describe('EditrapportFactComponent', () => {
  let component: EditrapportFactComponent;
  let fixture: ComponentFixture<EditrapportFactComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EditrapportFactComponent]
    });
    fixture = TestBed.createComponent(EditrapportFactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
