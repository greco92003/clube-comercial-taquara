import { PresentationSlides } from "@/components/presentation-slides"
import Image from "next/image"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Oportunidade - Clube Comercial de Taquara",
  description:
    "Proposta de venda parcial de área e planejamento para o futuro da instituição",
}

export default function OportunidadePage() {
  const slides = [
    // Slide 1: Abertura
    {
      id: 1,
      content: (
        <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-background to-primary/5 p-12 text-center">
          <Image
            src="/Logo.png"
            alt="Clube Comercial de Taquara"
            width={200}
            height={200}
            className="mb-8"
          />
          <h1 className="mb-4 text-5xl font-bold">
            Clube Comercial de Taquara
          </h1>
          <p className="mb-8 text-2xl text-muted-foreground">
            Proposta de venda parcial de área e planejamento para o futuro da
            instituição
          </p>
          <div className="max-w-3xl space-y-4 text-left text-lg">
            <p className="font-semibold">Objetivo da apresentação:</p>
            <ul className="list-inside list-disc space-y-2 text-muted-foreground">
              <li>A situação atual do clube</li>
              <li>Os desafios enfrentados pela diretoria</li>
              <li>As melhorias realizadas</li>
              <li>As dificuldades encontradas ao longo do caminho</li>
              <li>A proposta de venda de parte da área do clube</li>
              <li>O plano para o futuro da instituição</li>
            </ul>
          </div>
        </div>
      ),
    },

    // Slide 2: Desafios da Nova Diretoria
    {
      id: 2,
      content: (
        <div className="flex h-full flex-col items-center justify-center bg-background p-12">
          <h2 className="mb-8 text-4xl font-bold">
            Desafios da Nova Diretoria
          </h2>
          <div className="grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
            <div className="flex flex-col justify-center space-y-4">
              <p className="text-lg leading-relaxed">
                No dia <strong>02 de janeiro de 2024</strong>, a nova diretoria
                do Clube Comercial de Taquara, sob liderança do presidente{" "}
                <strong>Paulo Getúlio Prates Maia</strong>, iniciou suas
                atividades com o objetivo de resgatar as atividades que sempre
                foram orgulho do povo taquarense.
              </p>
              <p className="text-lg leading-relaxed">
                Desde o início, a diretoria assumiu um grande compromisso com a
                cidade e com a história da instituição.
              </p>
              <div className="rounded-lg bg-primary/10 p-6">
                <p className="mb-2 font-semibold">
                  Um dos maiores desafios encontrados:
                </p>
                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                  <li>Fazer o Clube Comercial se manter com suas atividades</li>
                  <li>Garantir a manutenção da estrutura existente</li>
                  <li>
                    Realizar as reformas necessárias que o clube precisava há
                    muitos anos
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative h-[500px] overflow-hidden rounded-lg bg-muted/20">
              <Image
                src="/diretoria.jpg"
                alt="Diretoria do Clube Comercial"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      ),
    },

    // Slide 3: Melhorias - Renovação da Fachada
    {
      id: 3,
      content: (
        <div className="flex h-full flex-col items-center justify-center bg-background p-12">
          <h2 className="mb-8 text-4xl font-bold">
            Melhorias Realizadas: Renovação da Fachada
          </h2>
          <div className="grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
            <div className="relative h-[400px] overflow-hidden rounded-lg bg-muted/20">
              <Image
                src="/fachada-antiga.png"
                alt="Fachada antiga"
                fill
                className="object-contain"
              />
              <div className="absolute right-0 bottom-0 left-0 bg-black/60 p-2 text-center text-white">
                Antes
              </div>
            </div>
            <div className="relative h-[400px] overflow-hidden rounded-lg bg-muted/20">
              <Image
                src="/fachada.png"
                alt="Fachada renovada"
                fill
                className="object-contain"
              />
              <div className="absolute right-0 bottom-0 left-0 bg-black/60 p-2 text-center text-white">
                Depois
              </div>
            </div>
          </div>
          <div className="mt-8 max-w-4xl space-y-4 text-center">
            <p className="text-lg leading-relaxed">
              Com muita ajuda da comunidade e com empréstimo captado junto a
              bancos, o Clube Comercial teve sua fachada renovada.
            </p>
            <p className="text-lg leading-relaxed">
              O trabalho foi realizado com auxílio de uma{" "}
              <strong>
                especialista em patrimônios históricos e culturais
              </strong>
              , garantindo que a restauração respeitasse o valor histórico do
              prédio.
            </p>
          </div>
        </div>
      ),
    },
    // Slide 4: Modernização da Iluminação das Quadras de Tênis
    {
      id: 4,
      content: (
        <div className="flex h-full flex-col items-center justify-center bg-background p-12">
          <h2 className="mb-8 text-4xl font-bold">
            Modernização da Iluminação das Quadras de Tênis
          </h2>
          <div className="grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
            <div className="relative h-[400px] overflow-hidden rounded-lg bg-muted/20">
              <Image
                src="/iluminação-tenis1.png"
                alt="Iluminação das quadras de tênis"
                fill
                className="object-contain"
              />
            </div>
            <div className="relative h-[400px] overflow-hidden rounded-lg bg-muted/20">
              <Image
                src="/iluminação-tenis2.png"
                alt="Iluminação das quadras de tênis"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <div className="mt-8 max-w-4xl space-y-4 text-center">
            <p className="text-lg leading-relaxed">
              Outra conquista importante foi a modernização da iluminação das
              quadras de tênis.
            </p>
            <p className="text-lg leading-relaxed">
              Os antigos refletores foram substituídos por{" "}
              <strong>refletores LED</strong>, proporcionando:
            </p>
            <ul className="list-inside list-disc space-y-2 text-left text-lg">
              <li>Melhor iluminação</li>
              <li>Mais eficiência energética</li>
              <li>Melhor experiência para os praticantes de tênis</li>
            </ul>
          </div>
        </div>
      ),
    },

    // Slide 5: Reforma dos Banheiros
    {
      id: 5,
      content: (
        <div className="flex h-full flex-col items-center justify-center bg-background p-12">
          <h2 className="mb-8 text-4xl font-bold">Reforma dos Banheiros</h2>
          <div className="max-w-4xl space-y-6 text-center">
            <p className="text-lg leading-relaxed">
              Também foram reformados os banheiros da entrada principal e do
              salão principal.
            </p>
            <p className="text-lg leading-relaxed">
              As reformas foram realizadas com{" "}
              <strong>acabamentos de altíssima qualidade</strong>, buscando
              oferecer mais conforto e dignidade aos frequentadores do clube.
            </p>
          </div>
        </div>
      ),
    },

    // Slide 6: Dificuldades - Enchente 2024
    {
      id: 6,
      content: (
        <div className="flex h-full flex-col items-center justify-center bg-background p-12">
          <h2 className="mb-8 text-4xl font-bold">Dificuldades Enfrentadas</h2>
          <div className="grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
            <div className="relative h-[300px] overflow-hidden rounded-lg bg-muted/20">
              <Image
                src="/enchentes1.png"
                alt="Enchente 2024"
                fill
                className="object-contain"
              />
            </div>
            <div className="relative h-[300px] overflow-hidden rounded-lg bg-muted/20">
              <Image
                src="/enchentes2.png"
                alt="Enchente 2024"
                fill
                className="object-contain"
              />
            </div>
            <div className="relative h-[300px] overflow-hidden rounded-lg bg-muted/20">
              <Image
                src="/enchentes3.png"
                alt="Enchente 2024"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <div className="mt-8 max-w-4xl space-y-4 text-center">
            <p className="text-lg leading-relaxed">
              Com a <strong>forte enchente de 2024</strong>, o Clube Comercial
              passou por um período extremamente difícil.
            </p>
            <p className="text-lg leading-relaxed">
              Diversos eventos previamente agendados para o salão principal
              precisaram ser cancelados, fazendo com que o clube perdesse uma
              importante fonte de renda.
            </p>
            <div className="rounded-lg bg-primary/10 p-6">
              <p className="text-lg leading-relaxed">
                Apesar das dificuldades, o Clube Comercial assumiu sua
                responsabilidade como uma das principais sociedades da cidade de
                Taquara, cedendo seu espaço para que a prefeitura pudesse
                receber e organizar doações de mantimentos destinados às
                famílias mais necessitadas.
              </p>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 7: Cenário Atual
    {
      id: 7,
      content: (
        <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-destructive/10 via-background to-destructive/5 p-12">
          <h2 className="mb-8 text-4xl font-bold">Cenário Atual</h2>
          <div className="max-w-4xl space-y-6 text-center">
            <p className="text-xl leading-relaxed">
              No ano de <strong>2026</strong>, o Clube Comercial de Taquara
              enfrenta uma situação financeira muito difícil.
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-lg bg-background p-6 text-left">
                <p className="mb-2 font-semibold text-primary">No passado:</p>
                <p className="text-lg">
                  Mais de <strong>500 sócios em dia</strong> contribuindo para
                  manter a estrutura e as atividades
                </p>
              </div>
              <div className="rounded-lg bg-destructive/10 p-6 text-left">
                <p className="mb-2 font-semibold text-destructive">Hoje:</p>
                <p className="text-lg">
                  Dificuldades até mesmo para manter um funcionário responsável
                  pela manutenção das quadras de tênis e pagar a conta de
                  energia elétrica mensal
                </p>
              </div>
            </div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              A situação financeira exige que decisões importantes sejam
              analisadas com responsabilidade e visão de futuro.
            </p>
          </div>
        </div>
      ),
    },

    // Slide 8: Oportunidade de Venda
    {
      id: 8,
      content: (
        <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-background to-primary/5 p-12">
          <h2 className="mb-8 text-4xl font-bold">Oportunidade de Venda</h2>
          <div className="max-w-4xl space-y-6 text-center">
            <p className="text-xl leading-relaxed">
              O Clube Comercial de Taquara recebeu uma proposta para vender uma
              parte de sua área.
            </p>
            <div className="rounded-lg bg-background p-8">
              <p className="mb-4 text-lg font-semibold">
                Área proposta para venda:
              </p>
              <p className="mb-6 text-xl">
                Espaço que vai{" "}
                <strong>desde as piscinas até as quadras de tênis</strong>
              </p>
              <div className="space-y-4">
                <p className="text-lg">
                  Para garantir total transparência e segurança na negociação:
                </p>
                <ul className="list-inside list-disc space-y-2 text-left text-lg">
                  <li>
                    O negócio passou pela avaliação de{" "}
                    <strong>três imobiliárias de credibilidade</strong> da
                    cidade
                  </li>
                  <li>
                    A área foi avaliada em{" "}
                    <strong className="text-2xl text-primary">
                      6,6 milhões de reais
                    </strong>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 9: As Principais Dúvidas
    {
      id: 9,
      content: (
        <div className="flex h-full flex-col items-center justify-center bg-background p-12">
          <h2 className="mb-12 text-4xl font-bold">As Principais Dúvidas</h2>
          <div className="grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-lg bg-primary/10 p-8 text-center">
              <div className="mb-4 text-6xl">🎾</div>
              <p className="text-2xl font-semibold">Pergunta 1</p>
              <p className="mt-4 text-xl">
                Para onde irão as quadras de tênis?
              </p>
            </div>
            <div className="rounded-lg bg-primary/10 p-8 text-center">
              <div className="mb-4 text-6xl">💰</div>
              <p className="text-2xl font-semibold">Pergunta 2</p>
              <p className="mt-4 text-xl">
                O que será feito com os 6,6 milhões de reais?
              </p>
            </div>
          </div>
          <p className="mt-12 max-w-3xl text-center text-lg text-muted-foreground">
            Antes de qualquer decisão, a diretoria entende que é fundamental
            responder essas duas perguntas com clareza.
          </p>
        </div>
      ),
    },

    // Slide 10: Destino das Quadras de Tênis
    {
      id: 10,
      content: (
        <div className="flex h-full flex-col items-center justify-center bg-background p-12">
          <h2 className="mb-8 text-4xl font-bold">
            Destino das Quadras de Tênis
          </h2>
          <div className="max-w-4xl space-y-6">
            <p className="text-center text-xl leading-relaxed">
              Caso o negócio seja concretizado, a diretoria se compromete a
              entregar para o tênis do Clube Comercial de Taquara uma{" "}
              <strong>nova estrutura completa</strong>.
            </p>
            <div className="rounded-lg bg-primary/10 p-8">
              <p className="mb-4 text-center text-lg font-semibold">
                O projeto contempla:
              </p>
              <ul className="space-y-3 text-lg">
                <li className="flex items-start gap-3">
                  <span className="text-primary">✓</span>
                  <span>
                    <strong>3 quadras de tênis</strong>, sendo 1 quadra coberta
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">✓</span>
                  <span>
                    <strong>2 vestiários</strong> (1 feminino e 1 masculino)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">✓</span>
                  <span>
                    <strong>1 espaço bistrô com churrasqueiras</strong>
                  </span>
                </li>
              </ul>
            </div>
            <div className="rounded-lg bg-background p-6">
              <p className="mb-2 font-semibold">O espaço bistrô permitirá:</p>
              <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                <li>Venda de comes e bebidas</li>
                <li>Convívio social entre os frequentadores</li>
                <li>Momentos de qualidade após as atividades esportivas</li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 11: Local da Nova Estrutura
    {
      id: 11,
      content: (
        <div className="flex h-full flex-col items-center justify-center bg-background p-12">
          <h2 className="mb-8 text-4xl font-bold">Local da Nova Estrutura</h2>
          <div className="max-w-4xl space-y-6 text-center">
            <p className="text-xl leading-relaxed">
              A área para construção está sendo definida em conjunto com a{" "}
              <strong>Prefeitura de Taquara</strong>.
            </p>
            <div className="rounded-lg bg-primary/10 p-8">
              <p className="mb-4 text-lg font-semibold">Detalhes do acordo:</p>
              <ul className="space-y-3 text-left text-lg">
                <li className="flex items-start gap-3">
                  <span className="text-primary">✓</span>
                  <span>
                    A prefeitura irá ceder o espaço em{" "}
                    <strong>comodato por um período de 20 anos</strong>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">✓</span>
                  <span>
                    O projeto está avaliado em: <strong>xx mil reais</strong>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">✓</span>
                  <span>
                    Prazo estimado de conclusão: <strong>xx meses</strong>
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 12: Sobre o Comodato
    {
      id: 12,
      content: (
        <div className="flex h-full flex-col items-center justify-center bg-background p-12">
          <h2 className="mb-8 text-4xl font-bold">Sobre o Comodato</h2>
          <div className="max-w-4xl space-y-6">
            <p className="text-center text-xl leading-relaxed">
              O período de comodato existe para que:
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-lg bg-primary/10 p-6 text-center">
                <div className="mb-3 text-4xl">🏢</div>
                <p className="text-lg">
                  A prefeitura tenha seu espaço institucional ocupado
                </p>
              </div>
              <div className="rounded-lg bg-primary/10 p-6 text-center">
                <div className="mb-3 text-4xl">🔧</div>
                <p className="text-lg">O local receba manutenção</p>
              </div>
              <div className="rounded-lg bg-primary/10 p-6 text-center">
                <div className="mb-3 text-4xl">⚽</div>
                <p className="text-lg">
                  O espaço seja utilizado para atividades sociais e esportivas
                  pela comunidade taquarense
                </p>
              </div>
            </div>
            <div className="rounded-lg bg-background p-6">
              <p className="text-lg leading-relaxed">
                Existem diversos exemplos de casos semelhantes onde os contratos
                são renovados quando o espaço continua sendo utilizado e mantido
                adequadamente.
              </p>
              <p className="mt-4 text-lg font-semibold text-primary">
                Caso o espaço não seja abandonado, não existem motivos para o
                encerramento do comodato.
              </p>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 13: Destino dos 6,6 Milhões
    {
      id: 13,
      content: (
        <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-background to-primary/5 p-12">
          <h2 className="mb-8 text-4xl font-bold">
            Destino dos 6,6 Milhões de Reais
          </h2>
          <div className="max-w-4xl space-y-6 text-center">
            <p className="text-2xl font-semibold text-primary">
              O que será feito com o valor da venda?
            </p>
            <div className="rounded-lg bg-background p-8">
              <p className="mb-6 text-xl leading-relaxed">
                O valor de <strong>6,6 milhões de reais</strong> será colocado
                em uma <strong>aplicação financeira</strong>.
              </p>
              <div className="rounded-lg bg-primary/10 p-6">
                <p className="mb-4 text-lg font-semibold">A regra proposta:</p>
                <p className="text-xl leading-relaxed">
                  Apenas uma <strong>porcentagem dos rendimentos</strong> dessa
                  aplicação poderá ser utilizada
                </p>
              </div>
              <p className="mt-6 text-lg text-muted-foreground">
                Dessa forma, o capital principal permanecerá preservado,
                garantindo segurança financeira para o clube.
              </p>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 14: Novo Estatuto
    {
      id: 14,
      content: (
        <div className="flex h-full flex-col items-center justify-center bg-background p-12">
          <h2 className="mb-8 text-4xl font-bold">Novo Estatuto</h2>
          <div className="max-w-4xl space-y-6">
            <p className="text-center text-xl leading-relaxed">
              Para garantir total segurança institucional:
            </p>
            <div className="rounded-lg bg-primary/10 p-8">
              <p className="mb-4 text-lg font-semibold">
                Será redigido um novo estatuto do clube, onde ficarão
                estabelecidas regras claras sobre:
              </p>
              <ul className="space-y-3 text-lg">
                <li className="flex items-start gap-3">
                  <span className="text-primary">✓</span>
                  <span>O uso dos rendimentos da aplicação</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">✓</span>
                  <span>A preservação do patrimônio financeiro do clube</span>
                </li>
              </ul>
            </div>
            <div className="rounded-lg bg-destructive/10 p-8">
              <p className="mb-4 text-xl font-semibold text-destructive">
                Proteção de longo prazo:
              </p>
              <p className="text-lg leading-relaxed">
                O estatuto <strong>não poderá ser alterado</strong> pelos
                próximos <strong>15 anos</strong>.
              </p>
            </div>
            <div className="rounded-lg bg-background p-6">
              <p className="mb-2 font-semibold">
                Esta medida tem como objetivo:
              </p>
              <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                <li>Garantir segurança para a instituição</li>
                <li>Proteger o patrimônio financeiro do clube</li>
                <li>
                  Assegurar a continuidade das atividades do Clube Comercial de
                  Taquara
                </li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },
  ]

  return (
    <div className="fixed inset-0 -mt-16">
      <PresentationSlides slides={slides} />
    </div>
  )
}
