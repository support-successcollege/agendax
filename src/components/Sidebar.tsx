import { Article } from "@/hooks/useArticles";
import { useSidebarWidgets, SidebarWidget } from "@/hooks/useSidebarWidgets";
import WidgetRotating from "@/components/WidgetRotating";
import EditorsPicks from "@/components/news/EditorsPicks";
import NewsletterSignup from "@/components/news/NewsletterSignup";

interface SidebarProps {
  articles: Article[];
  rotatingWidgets?: SidebarWidget[];
  /** The home page puts the signup in the main column, so the rail skips it. */
  showNewsletter?: boolean;
}

const Sidebar = ({
  articles,
  rotatingWidgets,
  showNewsletter = true,
}: SidebarProps) => {
  const { widgets } = useSidebarWidgets();

  const displayWidgets = rotatingWidgets ?? widgets.filter((w) => w.isActive);

  return (
    <aside className="space-y-8">
      {articles.length > 0 && <EditorsPicks articles={articles} />}

      {showNewsletter && <NewsletterSignup variant="rail" placement="rail" />}

      {/* Rotating CTA Widgets */}
      {displayWidgets.length > 0 && <WidgetRotating widgets={displayWidgets} />}
    </aside>
  );
};

export default Sidebar;
