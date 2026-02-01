import InteractiveChecklist from '../components/InteractiveChecklist.jsx';
import ResourceCard from '../components/ResourceCard.jsx';

const checklistSections = [
  {
    title: 'Planejamento',
    items: [
      {
        title: 'Defina o objetivo do app',
        detail:
          'Mapeie a dor do usuário, defina personas e registre o problema que o aplicativo resolve.',
      },
      {
        title: 'Esboce as telas principais',
        detail:
          'Crie wireframes simples (no papel ou Figma) para visualizar navegação e fluxo.',
      },
      {
        title: 'Liste as funcionalidades',
        detail:
          'Comece pelo MVP: telas, formulários, validações, navegação e integrações necessárias.',
      },
    ],
  },
  {
    title: 'Configuração do Android Studio',
    items: [
      {
        title: 'Instale o JDK 17+',
        detail: 'Android Studio Giraffe ou superior exige JDK atualizado; use o Embedded JDK.',
      },
      {
        title: 'Configure o emulador',
        detail:
          'Baixe uma imagem virtual (AVD) com API 33+ ou conecte um dispositivo físico via USB.',
      },
      {
        title: 'Crie um projeto Empty Activity',
        detail:
          'Selecione linguagem Kotlin, marque compatibilidade com Compose se quiser UI declarativa.',
      },
    ],
  },
  {
    title: 'Desenvolvimento',
    items: [
      {
        title: 'Estruture pacotes',
        detail: 'Separe features por camadas: ui, data, domain; inclua viewmodels quando necessário.',
      },
      {
        title: 'Implemente navegação',
        detail:
          'Use Navigation Component ou Compose Navigation para fluxos previsíveis e Deep Links.',
      },
      {
        title: 'Teste constantemente',
        detail:
          'Rode o app no emulador a cada alteração relevante; mantenha o Logcat visível para erros.',
      },
    ],
  },
  {
    title: 'Preparação para publicação',
    items: [
      {
        title: 'Configure o build release',
        detail: 'Crie um keystore seguro, habilite minify/obfuscate no Gradle e gere o .aab.',
      },
      {
        title: 'Revise políticas',
        detail:
          'Garanta conformidade com privacidade, permissões sensíveis e ícones exigidos pelo Google.',
      },
      {
        title: 'Crie assets de marketing',
        detail:
          'Prepare screenshots, ícones e descrição otimizada com palavras-chave para Play Store.',
      },
    ],
  },
];

const resources = [
  {
    title: 'Documentação oficial do Android Studio',
    description: 'Guia completo de instalação, atualizações de SDK e configuração do ambiente.',
    link: 'https://developer.android.com/studio',
  },
  {
    title: 'Guia Kotlin para iniciantes',
    description: 'Entenda a sintaxe básica e padrões idiomáticos antes de construir telas.',
    link: 'https://kotlinlang.org/docs/home.html',
  },
  {
    title: 'Material Design 3',
    description:
      'Componentes visuais, tokens de design e exemplos prontos para criar interfaces consistentes.',
    link: 'https://m3.material.io/',
  },
  {
    title: 'Play Console checklist',
    description: 'Checklist oficial antes da publicação com verificações de qualidade e privacidade.',
    link: 'https://developer.android.com/distribute/play-policies/launch-checklist',
  },
];

export default function Page() {
  return (
    <main className="page">
      <section className="hero">
        <div className="badge">
          <SparkIcon /> Guia rápido • Android Studio
        </div>
        <h1>Construa seu aplicativo Android com segurança do zero</h1>
        <p>
          Este painel reúne fluxo de trabalho, checklist interativo, snippets de código e materiais
          essenciais para você iniciar seu projeto no Android Studio sem travar em passos críticos.
        </p>
      </section>

      <section className="grid two" style={{ marginTop: '48px' }}>
        <article className="card">
          <h2>Sequência recomendada</h2>
          <ol>
            <li>Planeje o MVP focado na principal dor do usuário.</li>
            <li>Instale Android Studio e atualize SDKs e ferramentas.</li>
            <li>Crie o projeto com Empty Activity e configure o Git.</li>
            <li>Implemente telas principais e navegação.</li>
            <li>Integre dados (API ou local) e teste em múltiplos dispositivos.</li>
            <li>Prepare build release e publique na Play Store.</li>
          </ol>
          <div className="callout">
            <CheckIcon />
            <span>
              Garanta que o emulador está rápido ativando a aceleração por hardware (HAXM/Hypervisor
              Framework) nas configurações do Android Studio.
            </span>
          </div>
        </article>

        <article className="card">
          <h2>Estrutura sugerida do projeto</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Pasta</th>
                <th>Função</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>ui</td>
                <td>Telas, componentes Compose/View, estados e eventos.</td>
              </tr>
              <tr>
                <td>data</td>
                <td>Repos, fontes de dados, Retrofit/Room, DTOs.</td>
              </tr>
              <tr>
                <td>domain</td>
                <td>Casos de uso, modelos de domínio e validações.</td>
              </tr>
              <tr>
                <td>di</td>
                <td>Containers de injeção (Hilt/Koin) para dependências reutilizáveis.</td>
              </tr>
            </tbody>
          </table>
          <div className="callout warning">
            <AlertIcon />
            <span>
              Evite colocar regras de negócio em Activities ou Fragments. Centralize em ViewModels e
              casos de uso para facilitar testes.
            </span>
          </div>
        </article>
      </section>

      <section className="grid" style={{ marginTop: '40px' }}>
        <article className="card">
          <h2>Fluxo básico usando Kotlin + Jetpack Compose</h2>
          <p className="highlight">
            Abra o Android Studio &gt; New Project &gt; Empty Activity e marque a opção &quot;Use
            Kotlin&quot;. Depois, substitua o conteúdo do arquivo <strong>MainActivity.kt</strong>:
          </p>
          <pre className="code-block">
            <code>{codeSample}</code>
          </pre>
          <p>
            Para criar múltiplas telas, implemente uma navegação com <strong>NavHost</strong> e
            <strong> NavController</strong>. Use ViewModel com <strong>StateFlow</strong> para
            gerenciar estados assíncronos.
          </p>
        </article>
      </section>

      <section className="grid" style={{ marginTop: '40px' }}>
        <InteractiveChecklist sections={checklistSections} />
      </section>

      <section className="grid" style={{ marginTop: '40px' }}>
        <article className="card">
          <h2>Boas práticas rápidas</h2>
          <ul>
            <li>
              Configure o <strong>Gradle Versions Plugin</strong> para manter dependências
              atualizadas.
            </li>
            <li>
              Use <strong>Build Variants</strong> para separar ambientes dev/homologação/prod.
            </li>
            <li>
              Ative o <strong>StrictMode</strong> em builds debug para identificar acessos proibidos
              na UI thread.
            </li>
            <li>
              Crie testes instrumentados com <strong>Espresso</strong> e unitários com{' '}
              <strong>Junit/MockK</strong>.
            </li>
            <li>
              Monitore desempenho com <strong>Android Profiler</strong> (CPU, Memory, Network).
            </li>
          </ul>
        </article>
      </section>

      <section className="grid" style={{ marginTop: '40px' }}>
        <article className="card">
          <h2>Materiais recomendados</h2>
          <div className="resources">
            {resources.map((resource) => (
              <ResourceCard key={resource.title} {...resource} />
            ))}
          </div>
        </article>
      </section>

      <footer className="footer">
        Atualize este guia conforme seu projeto evolui e registre aprendizados no README do repositório.
      </footer>
    </main>
  );
}

const codeSample = `
package com.example.androidstarter

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            AndroidStarterApp()
        }
    }
}

@Composable
fun AndroidStarterApp() {
    var counter by remember { mutableStateOf(0) }

    MaterialTheme(
        colorScheme = lightColorScheme(),
        typography = Typography(),
    ) {
        Surface(modifier = Modifier.fillMaxSize()) {
            Column(
                modifier = Modifier.fillMaxSize().padding(24.dp),
                verticalArrangement = Arrangement.Center,
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(text = "Seu primeiro app Android", style = MaterialTheme.typography.headlineSmall)
                Spacer(modifier = Modifier.height(24.dp))
                Text(text = "Toques: $counter")
                Spacer(modifier = Modifier.height(16.dp))
                Button(onClick = { counter++ }) {
                    Text("Incrementar")
                }
            }
        }
    }
}
`.trim();

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2v5m0 10v5m8-8h-5M9 12H4m12.95-6.95-3.54 3.54M9.59 14.41 6.05 17.95m0-11.9 3.54 3.54m4.36 4.36 3.54 3.54"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M5 13l4 4L19 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M12 9v4m0 4h.01m-8.5 0h17L12 4 3.5 17z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

