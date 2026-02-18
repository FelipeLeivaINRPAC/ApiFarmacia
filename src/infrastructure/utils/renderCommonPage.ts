import fs from 'fs';
import path from 'path';

type Content = {
  title: string;
  description: string;
  url_documentation: string;
};

export const RenderCommonPage = ({ title, description, url_documentation }: Content): string => {
  const logoPath = path.resolve(
    'src/infrastructure/resources/img/logo.png'
  );

  const imageBase64 = fs.readFileSync(logoPath, {
    encoding: 'base64'
  });

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>${title}</title>

        <style>
            :root {
                --primary: #72AF95;
                --text-main: #2E5E4E;
                --text-muted: rgba(46, 94, 78, 0.7);
                --bg: #F4FAF8;
            }

            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
                font-family: "Segoe UI", Roboto, Arial, sans-serif;
            }

            body {
                min-height: 100vh;
                background: var(--bg);
                display: flex;
                align-items: center;
                justify-content: center;
                color: var(--text-main);
                position: relative;
                overflow: hidden;
            }

            body::before {
                content: "";
                position: absolute;
                inset: 0;
                background-image: url("data:image/png;base64,${imageBase64}");
                background-repeat: no-repeat;
                background-position: center;
                background-size: 55%;
                opacity: 0.06;
                pointer-events: none;
                z-index: 0;
            }

            .card {
                position: relative;
                z-index: 1;
                background: rgba(255, 255, 255, 0.9);
                border-radius: 18px;
                padding: 52px 60px;
                max-width: 800px;
                width: 92%;
                text-align: center;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.12);
                border: 1px solid rgba(114, 175, 149, 0.25);
                animation: fadeIn 1s ease-out;
            }

            h1 {
                font-size: 2.4rem;
                margin-bottom: 14px;
                color: var(--primary);
            }

            h2 {
                font-size: 1.1rem;
                font-weight: 400;
                color: var(--text-muted);
                margin-bottom: 30px;
                line-height: 1.6;
            }

            .footer {
                font-size: 0.85rem;
                color: var(--text-muted);
            }

            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: translateY(14px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        </style>
    </head>

    <body>
    <div class="card">
        <h1>${title}</h1>
        <p>${description}</p>
        <p>Te invitamos a ver la documentación de nuestro servicio ingresando a la siguiente dirección</p>
        <a href="${url_documentation}">${url_documentation}</a>
    </div>
    </body>
    </html>
`;
};
