import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GameItems } from './game-items';

describe('GameItems', () => {
  let component: GameItems;
  let fixture: ComponentFixture<GameItems>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GameItems]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GameItems);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
