import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListarCorridasComponent } from './listar-corridas.component';

describe('ListarCorridasComponent', () => {
  let component: ListarCorridasComponent;
  let fixture: ComponentFixture<ListarCorridasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListarCorridasComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListarCorridasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
