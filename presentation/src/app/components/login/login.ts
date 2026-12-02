import { Component, inject, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { FrmLogin } from '../forms/frm-login/frm-login';

@Component({
  selector: 'app-login',
  imports: [],
  template: ''
})
export class Login implements OnInit {
  private readonly dialogo = inject(MatDialog);

  ngOnInit(): void {
    this.dialogo.open(FrmLogin, {
      width: '100%',
      maxWidth: '28rem',
      disableClose: true
    });
  }
}
