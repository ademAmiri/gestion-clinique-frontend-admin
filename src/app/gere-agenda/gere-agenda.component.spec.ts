import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GereAgendaComponent } from './gere-agenda.component';

describe('GereAgendaComponent', () => {
  let component: GereAgendaComponent;
  let fixture: ComponentFixture<GereAgendaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GereAgendaComponent]
    });
    fixture = TestBed.createComponent(GereAgendaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
