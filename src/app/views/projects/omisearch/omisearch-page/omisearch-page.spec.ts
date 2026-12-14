import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OmisearchPage } from './omisearch-page';

describe('OmisearchPage', () => {
  let component: OmisearchPage;
  let fixture: ComponentFixture<OmisearchPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OmisearchPage],
    }).compileComponents();

    fixture = TestBed.createComponent(OmisearchPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
