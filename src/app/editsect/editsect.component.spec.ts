import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditsectComponent } from './editsect.component';

describe('EditsectComponent', () => {
  let component: EditsectComponent;
  let fixture: ComponentFixture<EditsectComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EditsectComponent]
    });
    fixture = TestBed.createComponent(EditsectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
