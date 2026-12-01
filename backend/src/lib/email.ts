// O serviço de e-mail do projeto ainda não foi escolhido. Quando for, basta criar
// outra implementação desta interface: quem envia e-mail não precisa mudar.
export interface EmailService {
  enviar(email: { para: string; assunto: string; texto: string }): Promise<void>;
}

// shortcut: só escreve no console (inclusive o link com token); trocar por um
// provedor real antes do deploy.
export const emailService: EmailService = {
  async enviar({ para, assunto, texto }) {
    console.log(`\n[e-mail simulado] Para: ${para}\nAssunto: ${assunto}\n${texto}\n`);
  },
};
