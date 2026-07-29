import { ReactComponent as Anfahrtsskizze } from './assets/anfahrt.svg'
import front1 from './assets/Front1.jpg?w=280;560;840;1120&format=webp&as=img'
import logo1 from './assets/Logo1.jpg?w=280;560;840;1120&format=webp&as=img'
import logo2 from './assets/Logo2.png?w=280;560;840;1120&format=webp&as=img'
import mic from './assets/Mic.jpg?w=280;560;840;1120&format=webp&as=img'
import ueberMich from './assets/UeberMich.jpg?w=280;560;840;1120&format=webp&as=img'
import { Image, IconSize, responsiveImageClass } from './components/Image'
import { sectionLinks } from './sectionLinks'

export const ContentArea = () => {
  // todo: sections, menu zentrieren und auf größeren screens immer anzeigen
  return (
    <div className="flex max-w-[1000px] flex-col items-center justify-center space-y-8 px-8 pb-8 text-center">
      <Image
        source={front1}
        alt="Corinna Dinkel"
        size={IconSize.md}
        eager
      />
      <h1>Herzlich Willkommen in der Privatpraxis für Stimmcoaching & Logopädie</h1>
      <span className='italic'> Individuell - ganzheitlich - ressourcenorientiert</span>
      <h1 id={sectionLinks.stimmCoaching}>Stimmcoaching</h1>
      <p >Ihre Stimme ist Ihre Visitenkarte und ein nicht zu unterschätzender Erfolgsfaktor.</p>
      <Image
        source={mic}
        alt="Mikrophon"
        size={IconSize.md}
      />
      <p>
        Ein Stimmcoaching ist gewinnbringend für alle Menschen, die ihre Stimme beruflich einsetzen wie z.B.
        Führungskräfte, ÄrztInnen,  LehrerInnen, ErzieherInnen, VerkäuferInnen, SporttrainerInnen, PolitikerInnen, PastorInnen, RednerInnen, etc.
      </p>
      <p>
        Nach einer ausführlichen Stimmanalyse arbeiten wir an der Optimierung Ihrer Fähigkeiten im Bereich Stimme, Sprechen und Körpersprache.
      </p>
      <p>Im indivduellen Einzelcoaching...</p>
      <ul>
        <li>… lernen Sie Ihre Stimme kennen</li>
        <li>… optimieren Sie die Ausdruckskraft Ihrer Stimme</li>
        <li>… erarbeiten wir eine physiologische Sprechweise, so dass Ihre Stimme belastbar wird</li>
        <li>… trainieren Sie eine präzise und deutliche Sprechweise</li>
        <li>… lernen Sie eine selbstbewusste Körpersprache</li>
        <li>… erhalten Sie Hintergrundwissen zur Stimmphysiologie</li>
      </ul>
      <p>
        Ziel ist es, Ihre Präsenz und Wirkungsweise zu steigern.
        Es wird Ihnen leichter fallen, beruflich und privat sicherer und lockerer vor Menschen zu sprechen.
      </p>
      <h1 id={sectionLinks.logopaedie}>Logopädie</h1>
      <Image
        source={logo1}
        alt="Logopädie mit Spiegel"
        size={IconSize.md}
      />
      <p>
        Logopädie ist die Behandlung von Stimm-, Sprech-, Sprach- und Schluckstörungen im Kindes-, Jugend oder Erwachsenenalter.
      </p>
      <p>
        Die Therapie umfasst eine ausführliche logopädische Diagnostik und Beratung unter Einbeziehung ärztlicher Befunde. Die Behandlung orientiert sich dabei immer am zu behandelnden Störungsbild und ist auf die individuellen Bedürfnissen der Patientinnen und Patienten abgestimmt.
      </p>
      <p>Folgende Störungsbilder behandle ich primär:</p>
      <ul>
        <li>- Sprachentwicklungs&shy;störung</li>
        <li>- Aussprachestörung</li>
        <li>- Stottern/Poltern</li>
        <li>- Stimmstörung</li>
        <li>- Gesichtslähmung</li>
        <li>- Dysarthrie</li>
        <li>- Aphasie</li>
      </ul>
      <Image
        source={logo2}
        alt="Logopädie mit Handpuppe"
        size={IconSize.md}
      />
      <p>Alle Therapieangebote sind systemisch-lösungsorientiert ausgerichtet.</p>
      <p>Anmeldung bitte telefonisch oder per E-Mail</p>
      <h2>Kosten:</h2>
      <p>Die Kosten für PrivatpatientInnen und Beihilfe-Versicherte werden üblicherweise von den privaten Krankenkassen übernommen. Entscheidend ist dabei Ihr individueller Versicherungsstatus. Generell erfolgt im Vorfeld der Behandlung eine Kostenvereinbarung. Die Rechnung über die entstandenen Kosten kann bei der privaten Krankenkasse zur Kostenübernahme eingereicht werden.</p>
      <p>Gesetzliche Krankenkassen bezahlen die Therapie in einer Privatpraxis leider nicht. Selbstverständlich besteht trotzdem die Möglichkeit zur Diagnostik und Therapie auf Selbstzahlerbasis.</p>
      <h2>Therapiedauer:</h2>
      <p>
        Die Gesamtdauer der logopädischen Untersuchung und Behandlung ist individuell und variiert von Patient zu Patient.
        Sie ist zum einen von der Art und Ausprägung der Symptomatik abhängig, aber auch von weiteren Faktoren wie Regelmäßigkeit der Termine,
        Mitarbeit, Kooperation, Motivation, häusliches Üben und der ärztlichen Verordnung über die Anzahl der Therapiesitzungen.
        Die Dauer einer logopädischen Sitzung umfasst in der Regel 45 min und erfolgt meistens als Einzelbehandlung.
      </p>
      <h1 id={sectionLinks.vortraege}>Vorträge & Workshops</h1>
      <p>Darüber hinaus biete ich für Interessierte Vorträge und Workshops an, die</p>
      <ul>
        <li>- in ihrem Beruf stimmlich stark gefordert sind, z.B. ErzieherInnen, LehrerInnen, Callcenter-MitarbeiterInnen.</li>
        <li>- Hintergrundwissen zum Thema Stimme und Prävention erhalten möchten.</li>
        <li>- langes Sprechen als anstrengend empfinden.</li>
        <li>- oft zu leise/monoton/undeutlich sprechen.</li>
      </ul>
      <p>
        Prävention setzt an, bevor sich durch unökonomische Stimmbelastung eine Stimmstörung entwickelt und Therapie nötig wird.
        In einem praxisbezogenen Training erarbeiten wir gemeinsam Techniken  zur Entwicklung des Stimmpotentials, zur Kräftigung von Stimme und Atmung.
        Gerne können Sie mich auch für weitere Vortragsthemen anfragen.
      </p>
      <h1 id={sectionLinks.ueber}>Über mich</h1>
      <p>2023: Eröffnung der Privatpraxis für Stimmcoaching & Logopädie</p>
      <p>2019-2022: Geburt meiner Kinder und Elternzeit; Stimmcoaching online</p>
      <p>2015-2019: Tätigkeit in Praxis für Logopädie + Systemische Therapie in Tübingen</p>
      <p>2012-2015: Tätigkeit in logopädischer Praxis in Weißenhorn, Kooperation mit Frühförderstelle</p>
      <p>2008-2011: Ausbildung zur Logopädin an der staatlich anerkannten Schule für Logopädie des Universitätsklinikums Ulm</p>
      <p>1987: In Balingen geboren</p>
      <Image source={ueberMich} alt="Corinna Dinkel" size={IconSize.md} />
      <h2>Fachliche Spezialisierungen:</h2>
      <ul>
        <li>- Stimmarbeit nach Prof. Linklater, die Befreiung der natürlichen Stimme</li>
        <li>- Integrative Stimmtherapie, Therapie spezieller Stimmstörungen nach Evemarie Haupt</li>
        <li>- Therapie der Singstimme nach Miriam Haupt</li>
        <li>- Systemisch-lösungsorientierte Therapie für LogopädInnen</li>
        <li>- Humor und Provokation nach Josè Amrein</li>
        <li>- Zertifizierung Therapeutisches Zaubern®, Zaubern als Medium für die therapeutische und pädagogische Arbeit mit Kindern, Jugendlichen und Familien</li>
        <li>- Neue Ideen für die Stottertherapie nach Josè Amrein</li>
        <li>- Kontextoptimierung-Evidenzbasierte Therapie grammatischer Störungen im Vorschul-und Schulalter nach Prof. Dr. Motsch</li>
        <li>- Der Wortschatzsammler-Strategietherapie lexikalischer Störungen im Vorschul-und Schulalter nach Prof. Dr. Motsch</li>
        <li>- Manuelle Schlucktherapie nach Heber</li>
        <li>- OsLo - Osteopathie & Logopädie</li>
      </ul>
      <h1 id={sectionLinks.anfahrt}>Anfahrt</h1>
      <Anfahrtsskizze className={responsiveImageClass} />
      <p>Seit 1.11.2024 befindet sich die Praxis in der Neuffenstraße 9 in 72336 Balingen</p>
      <p>Kostenlose Parkmöglichkeiten finden sich entlang der Neuffenstraße und der Roßbergstraße.</p>
      <p>Nach Absprache ist der Zugang über einen Nebeneingang in der Roßbergstraße auch barrierefrei möglich.</p>
      <section className='space-y-8 [&>p]:text-sm'>
        <h1 id={sectionLinks.impressum}>Impressum</h1>
        <p>
          Angaben gemäß § 5 DDG<br />
          Corinna Dinkel<br />
          Privatpraxis für Stimmcoaching & Logopädie<br />
          Neuffenstraße 9<br />
          72336 Balingen<br />
          +49 (0) 7433/9670554<br />
          info@stimmcoaching-logopaedie.de
        </p>
        <h2>Berufsbezeichnung und berufsrechtliche Regelungen</h2>
        <p>
          Gesetzliche Berufsbezeichnung: Logopädin<br />
          Verliehen in der Bundesrepublik Deutschland<br />
          Zuständige Aufsichtsbehörde: Regierungspräsidium Tübingen, Konrad-Adenauer-Straße 20, 72072 Tübingen<br />
          Berufsrechtliche Regelung: Gesetz über den Beruf des Logopäden (LogopG), einsehbar unter gesetze-im-internet.de/logopg
        </p>
        <h2>Verbraucherstreitbeilegung</h2>
        <p>Ich bin nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
      </section>
      <section className='space-y-8 [&>p]:text-sm'>
        <h1 id={sectionLinks.datenschutz}>Datenschutzerklärung</h1>
        <p>
          Der Schutz Ihrer personenbezogenen Daten ist mir ein wichtiges Anliegen.
          Diese Website setzt <strong>keine Cookies</strong> und verwendet weder Tracking- noch Analysewerkzeuge.
          Es werden auch keine Inhalte von Drittanbietern nachgeladen – also keine externen Schriftarten, Karten, Videos oder Social-Media-Elemente.
        </p>
        <h2>Verantwortliche Stelle</h2>
        <p>
          Corinna Dinkel<br />
          Privatpraxis für Stimmcoaching & Logopädie<br />
          Neuffenstraße 9<br />
          72336 Balingen<br />
          07433/9670554<br />
          info@stimmcoaching-logopaedie.de
        </p>
        <h2>Server-Logfiles</h2>
        <p>
          Beim Aufruf dieser Website übermittelt Ihr Browser technisch notwendige Daten an den Webserver, die dort in sogenannten Logfiles gespeichert werden:
        </p>
        <ul className='text-sm'>
          <li>Datum und Uhrzeit der Anforderung</li>
          <li>Name der angeforderten Datei</li>
          <li>Seite, von der aus die Datei angefordert wurde</li>
          <li>Zugriffsstatus</li>
          <li>Verwendeter Webbrowser und verwendetes Betriebssystem</li>
          <li>IP-Adresse des anfordernden Rechners</li>
          <li>Übertragene Datenmenge</li>
        </ul>
        <p>
          Diese Daten sind für den Verbindungsaufbau technisch erforderlich und dienen daneben der Systemsicherheit und -stabilität.
          Rechtsgrundlage ist mein berechtigtes Interesse an einem sicheren und störungsfreien Betrieb der Website (Art. 6 Abs. 1 lit. f DSGVO).
          Ich werte diese Daten nicht aus und führe sie nicht mit anderen Datenquellen zusammen.
          Sie werden vom Hosting-Anbieter automatisch gelöscht, sobald sie für die genannten Zwecke nicht mehr erforderlich sind.
        </p>
        <h2>Hosting</h2>
        <p>
          Diese Website wird bei Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, USA, gehostet.
          Netlify verarbeitet die oben genannten Logfile-Daten in meinem Auftrag auf Grundlage eines Vertrags zur Auftragsverarbeitung nach Art. 28 DSGVO.
          Dabei können Daten in die USA übermittelt werden.
          Netlify ist unter dem EU-U.S. Data Privacy Framework zertifiziert; die Übermittlung stützt sich damit auf den Angemessenheitsbeschluss der EU-Kommission nach Art. 45 DSGVO.
          Ergänzend verwendet Netlify die Standardvertragsklauseln der EU-Kommission nach Art. 46 Abs. 2 lit. c DSGVO.
        </p>
        <h2>Kontaktaufnahme</h2>
        <p>
          Wenn Sie mich per E-Mail oder Telefon kontaktieren, verarbeite ich Ihre Angaben ausschließlich zur Bearbeitung Ihrer Anfrage
          (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO) und lösche sie, sobald der Vorgang abgeschlossen ist und keine gesetzlichen Aufbewahrungsfristen entgegenstehen.
          Bitte beachten Sie, dass unverschlüsselte E-Mails auf dem Übertragungsweg von Dritten mitgelesen werden können.
          Angaben zu Ihrer Gesundheit senden Sie mir daher bitte nicht per E-Mail, sondern besprechen diese telefonisch oder persönlich.
        </p>
        <h2>SSL- bzw. TLS-Verschlüsselung</h2>
        <p>
          Diese Website wird ausschließlich verschlüsselt übertragen.
          Sie erkennen das am „https://“ in der Adresszeile Ihres Browsers und am Schloss-Symbol.
        </p>
        <h2>Ihre Rechte</h2>
        <p>
          Sie haben jederzeit das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO),
          Einschränkung der Verarbeitung (Art. 18 DSGVO) und Datenübertragbarkeit (Art. 20 DSGVO).
          Der Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO können Sie nach Art. 21 DSGVO widersprechen.
          Wenden Sie sich dazu bitte an die oben genannte verantwortliche Stelle.
        </p>
        <p>
          Unabhängig davon steht Ihnen ein Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde zu, für Baden-Württemberg beim
          Landesbeauftragten für den Datenschutz und die Informationsfreiheit Baden-Württemberg, Lautenschlagerstraße 20, 70173 Stuttgart.
        </p>
      </section>
    </div >
  )
}
