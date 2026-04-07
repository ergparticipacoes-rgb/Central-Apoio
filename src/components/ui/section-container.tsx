import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Section, type SectionSpacing } from "@/components/ui/section";

type SectionContainerProps = {
  id?: string;
  borderedTop?: boolean;
  spacing?: SectionSpacing;
  sectionClassName?: string;
  containerClassName?: string;
  children: ReactNode;
};

export function SectionContainer({
  id,
  borderedTop = false,
  spacing = "default",
  sectionClassName,
  containerClassName,
  children,
}: SectionContainerProps) {
  return (
    <Section
      id={id}
      borderedTop={borderedTop}
      spacing={spacing}
      className={sectionClassName}
    >
      <Container className={containerClassName}>{children}</Container>
    </Section>
  );
}
