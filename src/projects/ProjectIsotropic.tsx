import { math } from '../math';
import { T } from '../i18n';


export default () => <T t={{
  en: () => <div>
    <p>I proved that:</p>
    <ul>
      <li>These algorithms are equivalent for all {math`n \geq 2`} if and only if {math`p\in\{1,2,\infty\}`}:
        <ol>
          <li>sample the p-sphere, uniformly in the euclidean sense</li>
          <li>sample the p-ball (volume), uniformly in the euclidean sense, and project the vector on the p-sphere</li>
          <li>sample the n-dimensional p-isotropic distribution and project the vector on the p-sphere</li>
          <li>sample the p-sphere, uniformly in the sense of the metric induced by the p-norm</li>
        </ol>
      </li>
      <li>A continuous distribution in n dimensions {(math`n\geq 2`)} with independent and identically distributed coordinates is isotropic in the p-norm if and only if its density is given by {math`\[ f(\mathbf{x}) = \frac{1}{D} \exp\left( -\frac{\|\mathbf{x}\|_p^p}{p\,b^p} \right) \]`} for some scale {math`b>0`}, where {math`D = \left(2\,b\,p^{\frac{1}{p}-1}\,\Gamma(\tfrac{1}{p})\right)^n`}.
        <br />
        This converges to a uniform distribution in {math`(-b, b)^n`} as {math`p\to\infty`}.
      </li>
      <li>
        The Gaussian, Laplace and uniform distributions are isotropic in different norms, and their heavy tailed counterparts (Cauchy, Lomax and a mixture uniform-pareto) are projections of random directions.
      </li>
    </ul>
  </div>,
  es: () => <div>
    <p>Probé que:</p>
    <ul>
      <li>Estos algoritmos son equivalentes para todo {math`n \geq 2`} si y solo si {math`p\in\{1,2,\infty\}`}:
        <ol>
          <li>muestrear la p-esfera, uniformemente en el sentido euclidiano</li>
          <li>muestrear la p-bola (volumen), uniformemente en el sentido euclidiano, y proyectar el vector en la p-esfera</li>
          <li>muestrear la distribución p-isotrópica n-dimensional y proyectar el vector en la p-esfera</li>
          <li>muestrear la p-esfera, uniformemente en el sentido de la métrica inducida por la p-norma</li>
        </ol>
      </li>
      <li>Una distribución continua en n dimensiones {(math`n\geq 2`)} con coordenadas independientes e idénticamente distribuidas es isotrópica en la norma p si y solo si su densidad está dada por {math`\[ f(\mathbf{x}) = \frac{1}{D} \exp\left( -\frac{\|\mathbf{x}\|_p^p}{p\,b^p} \right) \]`} para alguna escala {math`b>0`}, donde {math`D = \left(2\,b\,p^{\frac{1}{p}-1}\,\Gamma(\tfrac{1}{p})\right)^n`}.
        <br />
        Esto converge a una distribución uniforme en {math`(-b, b)^n`} cuando {math`p\to\infty`}.
      </li>
      <li>
        Las distribuciones gaussiana, laplaciana y uniforme son isotrópicas en diferentes normas, y sus contrapartes de colas pesadas (Cauchy, Lomax y una mezcla uniforme-pareto) son proyecciones de direcciones aleatorias.
      </li>
    </ul>
  </div>,

  fr: () => <div>
    <p>J'ai prouvé que :</p>
    <ul>
      <li>Ces algorithmes sont équivalents pour tout {math`n \geq 2`} si et seulement si {math`p\in\{1,2,\infty\}`}:
        <ol>
          <li>échantillonner la p-sphère, uniformément au sens euclidien</li>
          <li>échantillonner la p-balle (volume), uniformément au sens euclidien, et projeter le vecteur sur la p-sphère</li>
          <li>échantillonner la distribution p-isotropique n-dimensionnelle et projeter le vecteur sur la p-sphère</li>
          <li>échantillonner la p-sphère, uniformément au sens de la métrique induite par la p-norme</li>
        </ol>
      </li>
      <li>Une distribution continue en n dimensions {(math`n\geq 2`)} à coordonnées indépendantes et identiquement distribuées est isotropique dans la norme p si et seulement si sa densité est donnée par {math`\[ f(\mathbf{x}) = \frac{1}{D} \exp\left( -\frac{\|\mathbf{x}\|_p^p}{p\,b^p} \right) \]`} pour une échelle {math`b>0`}, où {math`D = \left(2\,b\,p^{\frac{1}{p}-1}\,\Gamma(\tfrac{1}{p})\right)^n`}.
        <br />
        Cela converge vers une distribution uniforme dans {math`(-b, b)^n`} lorsque {math`p\to\infty`}.
      </li>
      <li>
        Les distributions gaussienne, laplacienne et uniforme sont isotropiques dans différentes normes, et leurs contreparties à queue lourde (Cauchy, Lomax et un mélange uniforme-pareto) sont des projections de directions aléatoires.
      </li>
    </ul>
  </div>,
  de: () => <div>
    <p>Ich habe Folgendes bewiesen:</p>
    <ul>
      <li>Diese Algorithmen sind für alle {math`n \geq 2`} äquivalent, wenn und nur wenn {math`p\in\{1,2,\infty\}`}:
        <ol>
          <li>aus der p-Einheitssphäre, gleichmäßig im euklidischen Sinne, auswählen</li>
          <li>aus der p-Einheitskugel (Volumen), gleichmäßig im euklidischen Sinne, auswählen und den Vektor auf die p-Sphäre projizieren</li>
          <li>aus der n-dimensionalen p-isotropischen Verteilung auswählen und den Vektor auf die p-Sphäre projizieren</li>
          <li>aus der p-Einheitssphäre, gleichmäßig im Sinne der Metrik, die durch die p-Norm induziert wird, auswählen</li>
        </ol>
      </li>
      <li>Eine stetige Verteilung in n Dimensionen {(math`n\geq 2`)} mit unabhängigen und identisch verteilten Koordinaten ist isotrop in der p-Norm, wenn und nur wenn ihre Dichte durch {math`\[ f(\mathbf{x}) = \frac{1}{D} \exp\left( -\frac{\|\mathbf{x}\|_p^p}{p\,b^p} \right) \]`} für eine Skala {math`b>0`} gegeben ist, wobei {math`D = \left(2\,b\,p^{\frac{1}{p}-1}\,\Gamma(\tfrac{1}{p})\right)^n`}.
        <br />
        Dies konvergiert zu einer gleichmäßigen Verteilung in {math`(-b, b)^n`} für {math`p\to\infty`}.
      </li>
      <li>
        Die Gauß-, Laplace- und Uniform-Verteilungen sind in verschiedenen Normen isotrop, und ihre Gegenstücke mit schweren Rändern (Cauchy, Lomax und eine Mischung aus Uniform-Pareto) sind Projektionen zufälliger Richtungen.
      </li>
    </ul>
  </div>,
}} />;
