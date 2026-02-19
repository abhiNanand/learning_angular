import {Component,  model} from "@angular/core";
@Component({
selector: 'my-profile',
template: `<p> This is profile component</p>
           <h2>ParentValue: {{parentValue()}}</h2>
           <button (click)="increaseInsideChild()">Increase Inside Child</button>
           <ng-content select="[name]"></ng-content>
`,
})

export class Profile{
parentValue=model<number>(0);

increaseInsideChild() {
    this.parentValue.update(v => v + 1);
  }

}