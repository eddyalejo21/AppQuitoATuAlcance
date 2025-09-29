import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookingConfirmedPage } from './booking-confirmed.page';

describe('BookingConfirmedPage', () => {
  let component: BookingConfirmedPage;
  let fixture: ComponentFixture<BookingConfirmedPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BookingConfirmedPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
