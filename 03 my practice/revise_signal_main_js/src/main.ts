import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';


import { Component, signal, effect, computed } from '@angular/core';
@Component({
  selector: 'app-root',
  template: `
    Hello worldy!
  `,
})
export class Playground {
  man = signal({ name: 'john', age: 22 });
  man_value: { name: string; age: number } = this.man();

  compValue = computed(() => this.man().age); // not compValue: number = 0; bo compValue is Signal<number>

  constructor() {
    // When you update the signal multiple times synchronously (one after another, without any asynchronous delay), Angular batches these //updates and only triggers the effect after the constructor finishes. This means the effect does not run after each individual update, but //only once, reflecting the final state of the signal after all synchronous changes are done.
    effect(() => console.log('---- ny effect runs -----', this.man().age));

    console.log('1 this.man():', this.man_value);

    // copy all object properties except 'age'
    const { age, ...rest } = this.man();
    console.log('2a rest:', rest);
    console.log('2b after age removed', this.man_value);

    // To update the signal, 1. provide the full object
    this.man.set({ ...this.man(), age: 25 });
    console.log('4 after full object updated: ', this.man_value);

    // Copy all properties of man, but set a new value for age
    const updatedMan = { ...this.man(), age: 27 };
    this.man.set(updatedMan);
    console.log('5. copy object and update one prop: ', updatedMan);
  }
}
bootstrapApplication(Playground, appConfig);

// bootstrapApplication(AppComponent, appConfig)
//   .catch((err) => console.error(err));
