import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PayConfirmedPage } from './pay-confirmed.page';

describe('PayConfirmedPage', () => {
  let component: PayConfirmedPage;
  let fixture: ComponentFixture<PayConfirmedPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PayConfirmedPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
