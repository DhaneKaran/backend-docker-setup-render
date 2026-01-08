import { Injectable } from '@nestjs/common';
import { CreatePatientDto } from './dto/create-patient.dto';
import { Patient } from './interfaces/patient.interface';

@Injectable()
export class PatientsService {
  private patients: Patient[] = [];   // ✅ typed array
  private idCounter = 1;

  create(data: CreatePatientDto): Patient {
    const patient: Patient = {
      id: this.idCounter++,
      ...data,
    };
    this.patients.push(patient);
    return patient;
  }

  findAll(page: number, limit: number) {
    const start = (page - 1) * limit;
    const end = start + limit;

    return {
      total: this.patients.length,
      page,
      limit,
      data: this.patients.slice(start, end),
    };
  }

  update(id: number, data: CreatePatientDto): Patient | null {
    const index = this.patients.findIndex(p => p.id === id);
    if (index === -1) return null;

    this.patients[index] = { id, ...data };
    return this.patients[index];
  }

  remove(id: number): Patient | null {
    const index = this.patients.findIndex(p => p.id === id);
    if (index === -1) return null;

    return this.patients.splice(index, 1)[0];
  }
}
