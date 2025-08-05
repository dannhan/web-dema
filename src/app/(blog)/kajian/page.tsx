import BackButton from "@/components/Common/BackButton";
import ListPageLayout from "@/components/Common/ListPageLayout";
import PageHeader from "@/components/Common/PageHeader";

export default function Page() {
  return (
    <ListPageLayout>
      <BackButton />
      <PageHeader title="Daftar Kajian" searchPlaceholder="Cari Kajian" />
      <section className="mb-48 flex min-h-[20vh] items-center justify-center text-muted-foreground">
        <p>No Result Found.</p>
      </section>
    </ListPageLayout>
  );
}
