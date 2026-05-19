import { Component, OnInit } from '@angular/core';
import { MedecinService } from '../services/medecin.service';
import { AgendaServiceService } from '../services/agenda-service.service';

interface Agenda {
  id_Agenda: number;
  date: string;       // ✅ date au lieu de jour
  heureDebut: string;
  heureFin: string;
}

@Component({
  selector: 'app-gere-agenda',
  templateUrl: './gere-agenda.component.html',
  styleUrls: ['./gere-agenda.component.css']
})
export class GereAgendaComponent implements OnInit {

  medecins: any[] = [];
  agendas: any[] = [];
  selectedMedecinId: any = '';

  // Mode édition
  editingId: number | null = null;
  editCreneau = { date: '', heureDebut: '', heureFin: '' };

  // ✅ date au lieu de jour
  newCreneau = {
    date: '',
    heureDebut: '',
    heureFin: ''
  };

  constructor(
    private medecinService: MedecinService,
    private agendaService: AgendaServiceService
  ) {}

  ngOnInit(): void {
    this.medecinService.getAllmedecins().subscribe((data: any) => {
      this.medecins = data;
    });
  }

  onMedecinChange(): void {
    if (this.selectedMedecinId) {
      this.loadAgenda();
    } else {
      this.agendas = [];
    }
  }

  loadAgenda(): void {
    this.agendaService.getAgendaByMedecin(this.selectedMedecinId)
      .subscribe((data: any[]) => {
        this.agendas = data;
      });
  }

  addCreneau(): void {
    if (!this.newCreneau.date || !this.newCreneau.heureDebut || !this.newCreneau.heureFin) {
      alert('Veuillez remplir tous les champs !');
      return;
    }
    this.agendaService.addCreneauAgenda(this.selectedMedecinId, this.newCreneau)
      .subscribe(() => {
        this.loadAgenda();
        this.newCreneau = { date: '', heureDebut: '', heureFin: '' };
      });
  }

  startEdit(a: any): void {
    this.editingId = a.id_Agenda;
    this.editCreneau = { date: a.date, heureDebut: a.heureDebut, heureFin: a.heureFin };
  }

  saveEdit(id: number): void {
    this.agendaService.updateCreneauAgenda(id, this.editCreneau)
      .subscribe(() => {
        this.editingId = null;
        this.loadAgenda();
      });
  }

  cancelEdit(): void {
    this.editingId = null;
  }

  deleteCreneau(id: number): void {
    if (confirm('Confirmer la suppression ?')) {
      this.agendaService.deleteAgenda(id).subscribe(() => {
        this.loadAgenda();
      });
    }
  }
}