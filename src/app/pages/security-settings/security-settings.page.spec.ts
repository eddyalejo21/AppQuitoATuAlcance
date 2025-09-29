import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SecuritySettingsPage } from './security-settings.page';

describe('SecuritySettingsPage', () => {
  let component: SecuritySettingsPage;
  let fixture: ComponentFixture<SecuritySettingsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SecuritySettingsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
