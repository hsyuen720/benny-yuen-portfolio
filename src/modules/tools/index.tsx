import { getTranslations } from "next-intl/server";

import HairlineFigure from "~/components/hairlineFigure";
import Heading from "~/components/heading";
import { AppCollection, PortfolioSection } from "~/settings/constants";
import { AppTranslation } from "~/settings/i18n";
import type { ITool } from "~/types/data";
import getCollection from "~/utils/getCollection";
import { byOrder } from "~/utils/normalize";

import * as styles from "./styles.css";
import Section from "../section";
import * as sectionStyles from "../section/styles.css";

const groups = ["stack"] as const;

const Tools = async () => {
  const [t, tools] = await Promise.all([
    getTranslations(`${AppTranslation.Portfolio}.tools`),
    getCollection<ITool>(AppCollection.Tools),
  ]);

  return (
    <Section id={PortfolioSection.Tools} innerClassName={styles.inner}>
      <div className={styles.header}>
        <Heading title={t("title")} description={t("description")} />
        <HairlineFigure className={styles.figure} figure="Keyboard" label={t("title")} />
      </div>
      {groups.map((group) => {
        const items = tools.filter((tool) => tool.group === group).sort(byOrder);
        if (items.length === 0) return null;
        return (
          <div key={group}>
            <h3 className={sectionStyles.listTitle}>{t(group)}</h3>
            <ul className={styles.columns}>
              {items.map((tool) => (
                <li key={tool.id} className={styles.column}>
                  <span className={sectionStyles.rowLabel}>{tool.name}</span>
                  <span>{tool.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </Section>
  );
};
export default Tools;
