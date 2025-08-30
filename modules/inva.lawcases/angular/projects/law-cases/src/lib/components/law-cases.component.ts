import { Component, inject } from '@angular/core';
import { LawCasesService } from '../services/law-cases.service';

@Component({
  selector: 'lib-law-cases',
  template: ` <p>law-cases works now!</p> `,
})
export class LawCasesComponent {
  protected readonly service = inject(LawCasesService);

  constructor() {
    // this.service.sample().subscribe(console.log);
  }
}
