import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { ArrowLeftIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";

export default function BlogPage() {
  const title = "Lorem Ipsum";
  const updatedAt = new Date("2025-08-01T00:00:00Z");
  const coverImageUrl = null; // Replace with a real image path or leave blank
  const contentHtml = `
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam eget nibh eu
    sapien fermentum pulvinar. In dapibus ullamcorper dui pretium porta. Fusce
    quis vestibulum nulla, eget rutrum purus. Vivamus fringilla non sapien ac
    molestie. Nullam et gravida enim. Donec quis vehicula nunc. Nulla aliquam
    ligula nec ante dignissim rhoncus.
  </p>

  <p>
    Integer quis mi ac magna iaculis tristique ultricies vel tortor. Quisque vel
    risus diam. Nullam faucibus augue quis semper sollicitudin. Donec fermentum
    quis dui eu egestas. Fusce sollicitudin sit amet urna in eleifend. Fusce ac
    lectus a lectus fermentum egestas. Etiam vitae diam justo. Nullam enim lectus,
    cursus vel leo nec, dapibus blandit nisl. Duis posuere, eros quis efficitur
    posuere, metus nisl laoreet eros, non porta eros nibh ac mi. Donec et erat
    metus. Sed quis est elit.
  </p>

  <p>
    Etiam sit amet tortor tincidunt, varius nibh nec, ullamcorper ligula.
    Curabitur sed ultricies diam, venenatis consequat mi. Nunc quis sem in orci
    ultricies vehicula. Sed commodo eros ac orci commodo, nec vestibulum lorem
    tincidunt. Fusce id rutrum ligula. Duis posuere leo velit, in dapibus enim
    malesuada ac. Cras egestas in justo at varius. Duis vestibulum metus odio,
    eget suscipit eros ultrices tincidunt. Nam a enim aliquam, gravida sem sit
    amet, rhoncus nibh. Vestibulum ante ipsum primis in faucibus orci luctus et
    ultrices posuere cubilia curae; Sed quis dui sed sem fringilla finibus at id
    justo. Duis egestas placerat nisl nec posuere. In non volutpat nulla. Etiam
    sollicitudin, lacus eu sagittis commodo, purus dolor rutrum ante, sit amet
    cursus felis neque in arcu. Pellentesque non enim lobortis, congue quam sit
    amet, gravida dui. Nullam quis tortor dui.
  </p>

  <p>
    Ut in tincidunt leo. Nunc commodo nibh ultrices condimentum condimentum. Morbi
    id cursus nunc. Maecenas tempor magna tortor, vel mattis sapien vulputate nec.
    Praesent bibendum a est non scelerisque. Etiam a cursus elit, nec semper
    magna. Pellentesque id egestas quam, ac pretium neque. Sed vel facilisis
    augue, a euismod arcu. Nunc sed urna mauris.
  </p>

  <p>
    Quisque gravida quam metus, ut imperdiet enim feugiat non. Suspendisse sit
    amet placerat metus, non laoreet lacus. Maecenas aliquet vitae lorem ac
    rutrum. Ut id nulla sem. Etiam ac ligula id ante venenatis viverra. Lorem
    ipsum dolor sit amet, consectetur adipiscing elit. Aenean aliquam, justo id
    fringilla scelerisque, lectus ante auctor massa, vitae posuere tellus libero
    in metus. Etiam ornare orci id tortor rutrum cursus. Nulla ut auctor nunc, et
    bibendum lacus.
  </p>

  <p>
    Cras sed fermentum turpis. Nullam ullamcorper leo tellus, vel efficitur enim
    vehicula a. Nullam molestie rutrum ante sit amet lacinia. Duis odio turpis,
    venenatis quis mi at, tincidunt mattis nibh. Fusce rhoncus, dui id bibendum
    ultrices, sem velit ornare elit, at pulvinar nisi justo sed leo. Integer
    dapibus dolor tellus, nec mattis ex aliquet sagittis. Pellentesque dictum enim
    nec egestas tincidunt.
  </p>

  <p>
    In orci metus, accumsan quis pharetra sit amet, mollis id justo. Fusce a
    commodo sapien. Suspendisse pharetra nulla nec suscipit vulputate. Suspendisse
    potenti. Duis pretium vel dui vitae sagittis. Integer ultrices ante eu
    tincidunt fermentum. Nullam dignissim nisi velit, at interdum orci condimentum
    dignissim.
  </p>

  <p>
    Nam auctor, metus nec tempus commodo, orci ligula facilisis eros, vitae dictum
    sapien dolor a sapien. Cras facilisis auctor enim id interdum. Duis placerat
    dui in justo congue venenatis. Morbi mauris sem, sollicitudin finibus felis
    ac, luctus pulvinar mauris. Donec ullamcorper enim nisl, blandit viverra massa
    dignissim a. Aenean condimentum vulputate massa sed sagittis. Vivamus interdum
    ipsum vel ullamcorper finibus.
  </p>

  <p>
    Quisque ante mauris, sodales sed ornare vitae, faucibus sit amet velit. Nullam
    elementum lectus non porttitor accumsan. Suspendisse dictum et libero ut
    accumsan. Pellentesque tincidunt volutpat blandit. Integer quis orci nec odio
    scelerisque suscipit vitae ut urna. Donec mollis dignissim aliquet. Integer
    varius laoreet elit, a malesuada dolor placerat id. Integer aliquet laoreet
    libero non feugiat. Vestibulum ante ipsum primis in faucibus orci luctus et
    ultrices posuere cubilia curae; Donec convallis ornare neque eu vulputate.
    Cras accumsan lobortis nulla, id sagittis nunc viverra nec. Sed vehicula est
    quis urna pellentesque accumsan. Etiam neque leo, iaculis a pretium nec,
    commodo at nunc. Donec accumsan metus tellus, faucibus dignissim nulla
    eleifend condimentum. Sed fringilla ullamcorper turpis a gravida.
  </p>

  <p>
    Proin malesuada eros ut finibus molestie. Cras porttitor nulla tempor, viverra
    libero vel, faucibus felis. Nulla interdum dapibus facilisis. Suspendisse
    sodales felis vel lectus tincidunt rhoncus. Ut at pellentesque diam. Mauris
    vulputate dui nec luctus pulvinar. Pellentesque tincidunt leo quam, ac aliquam
    justo auctor at. Aenean finibus nunc vel sodales ullamcorper. Phasellus
    venenatis luctus massa id pharetra. Morbi faucibus lobortis leo, quis
    efficitur enim consequat vel.
  </p>
  `;

  return (
    <MaxWidthWrapper className="max-w-4xl pt-8 pb-16">
      <main>
        <div>
          <Button
            variant="ghost"
            size="lg"
            className="cursor-pointer text-muted-foreground hover:bg-transparent hover:text-foreground has-[>svg]:px-0 dark:hover:bg-transparent"
            asChild
          >
            <Link href="/">
              <ArrowLeftIcon />
              Back to Home
            </Link>
          </Button>

          <h1 className="pt-8 pb-2 text-3xl leading-tight font-bold md:text-4xl">
            {title}
          </h1>
          <div className="pb-6 text-sm text-muted-foreground">
            <time dateTime={updatedAt.toISOString()}>
              {format(updatedAt, "eeee, dd MMMM yyyy", { locale: id })}
            </time>
          </div>

          <div className="relative hidden h-[40vh] min-h-[300px] w-full py-2">
            {coverImageUrl ? (
              <Image
                src={coverImageUrl}
                alt={title}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="h-full w-full" />
            )}
          </div>
        </div>

        <article
          className="prose prose-lg max-w-full dark:prose-invert prose-headings:font-bold prose-a:text-primary hover:prose-a:underline"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </main>
    </MaxWidthWrapper>
  );
}
