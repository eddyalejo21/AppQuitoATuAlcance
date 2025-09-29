import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CitizenReportPage } from './citizen-report.page';

describe('CitizenReportPage', () => {
  let component: CitizenReportPage;
  let fixture: ComponentFixture<CitizenReportPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CitizenReportPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
