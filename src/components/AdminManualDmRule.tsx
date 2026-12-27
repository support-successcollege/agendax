import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Plus } from "lucide-react";

/**
 * A rule for a post the panel did not publish — a collab uploaded from the
 * Instagram app, say. The publisher arms rules for its own posts; this form
 * inserts the same row by hand, so the matching and the button message are
 * exactly the ones a panel post gets. The one difference is discovery: Meta
 * sends no webhook for another account's post, so manual rules are polled
 * (poll_comments, meta-dm-poll every few minutes). Nothing here sends: the
 * global settings decide the wording, the public reply and the button label.
 */

type Article = { id: string; title: string };

type Props = {
  /** The saved global settings, so a manual rule reads like a panel rule. */
  messageTemplate: string;
  publicReply: boolean;
  defaultDays: number;
  onCreated: () => void;
};

const AdminManualDmRule = ({ messageTemplate, publicReply, defaultDays, onCreated }: Props) => {
  const { toast } = useToast();
  const [keyword, setKeyword] = useState("");
  const [variants, setVariants] = useState("");
  const [platform, setPlatform] = useState<"instagram" | "facebook">("instagram");
  const [postId, setPostId] = useState("");
  const [days, setDays] = useState(defaultDays);
  const [query, setQuery] = useState("");
  const [articles, setArticles] = useState<Article[]>([]);
  const [article, setArticle] = useState<Article | null>(null);
  const [searching, setSearching] = useState(false);
  const [saving, setSaving] = useState(false);

  // The ten newest articles until the admin types, then a title search.
  const search = useCallback(async (text: string) => {
    setSearching(true);
    let request = supabase
      .from("articles")
      .select("id, title")
      .order("created_at", { ascending: false })
      .limit(10);
    const term = text.trim().replace(/[%_\\]/g, " ");
    if (term) request = request.ilike("title", `%${term}%`);
    const { data } = await request;
    setArticles((data ?? []) as Article[]);
    setSearching(false);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => void search(query), 300);
    return () => clearTimeout(timer);
  }, [query, search]);

  const create = async () => {
    const words = [keyword, ...variants.split(",")]
      .map((word) => word.trim())
      .filter(Boolean);
    const unique = [...new Map(words.map((word) => [word.toLowerCase(), word])).values()];
    const id = postId.trim();

    if (unique.length === 0 || unique.some((word) => /\s/.test(word))) {
      toast({
        title: "מילת מפתח לא תקינה",
        description: "מילה אחת בלי רווחים, ווריאציות מופרדות בפסיק.",
        variant: "destructive",
      });
      return;
    }
    // The webhook names the media by its numeric id. The shortcode in an
    // Instagram link is a different identifier and would never match.
    const idOk = platform === "instagram" ? /^\d+$/.test(id) : /^\d+(_\d+)?$/.test(id);
    if (!idOk) {
      toast({
        title: "מזהה פוסט לא תקין",
        description:
          platform === "instagram"
            ? "באינסטגרם צריך את ה-media_id המספרי של הפוסט, לא את הקוד שבקישור."
            : "בפייסבוק צריך מזהה פוסט מספרי, או pageid_postid.",
        variant: "destructive",
      });
      return;
    }
    if (!article) {
      toast({ title: "בחר כתבה", description: "הכלל שולח את הקישור לכתבה שנבחרה.", variant: "destructive" });
      return;
    }

    const link =
      `https://agendax.co.il/a/${article.id.slice(0, 8)}` +
      `?s=${platform === "instagram" ? "ig" : "fb"}&utm_content=${encodeURIComponent(id)}`;

    setSaving(true);
    // Insert, not upsert: a post that already has a rule keeps it, and the
    // admin is told instead of silently replacing a live rule.
    const { error } = await supabase.from("social_automations").insert({
      article_id: article.id,
      platform,
      post_external_id: id,
      keywords: unique,
      message: messageTemplate,
      public_reply: publicReply ? "שלחתי לך את הכתבה בפרטי 📩" : "",
      link_url: link,
      status: "active",
      // Meta sends no webhook for a post another account published, even
      // with us as coauthor, so a manual rule's comments are polled.
      poll_comments: true,
      expires_at: new Date(Date.now() + days * 86_400_000).toISOString(),
      updated_at: new Date().toISOString(),
    });
    setSaving(false);

    if (error) {
      toast({
        title: "יצירת הכלל נכשלה",
        description:
          error.code === "23505"
            ? "כבר קיים כלל לפוסט הזה בפלטפורמה הזו. מחק או השהה אותו ברשימה למטה ונסה שוב."
            : error.message,
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "הכלל נוצר",
      description: `מי שיגיב "${unique[0]}" על הפוסט יקבל את הכתבה בפרטי, לפי הגדרת ההודעה שלמעלה.`,
    });
    setKeyword("");
    setVariants("");
    setPostId("");
    onCreated();
  };

  return (
    <div className="space-y-3 rounded-xl border p-4">
      <p className="text-sm font-medium">כלל ידני לפוסט קיים</p>
      <p className="text-xs text-muted-foreground">
        לפוסט שלא פורסם מהפאנל, למשל קולאב שעלה מהאפליקציה. ההודעה, התגובה הפומבית והכפתור נלקחים
        מההגדרות שלמעלה, בדיוק כמו בכלל שהפאנל פותח לבד.
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1">
          <span className="block text-sm font-medium">מילת מפתח</span>
          <Input value={keyword} placeholder="הייטק" onChange={(e) => setKeyword(e.target.value)} />
        </label>
        <label className="space-y-1">
          <span className="block text-sm font-medium">וריאציות (מופרדות בפסיק)</span>
          <Input
            value={variants}
            placeholder="hightech, הייטק!"
            onChange={(e) => setVariants(e.target.value)}
          />
        </label>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-1">
          <span className="block text-sm font-medium">פלטפורמה</span>
          <span className="flex items-center gap-0.5 rounded-md border p-0.5">
            {(
              [
                ["instagram", "אינסטגרם"],
                ["facebook", "פייסבוק"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setPlatform(value)}
                className={`h-7 rounded px-3 text-sm ${
                  platform === value ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </span>
        </div>
        <label className="min-w-[220px] flex-1 space-y-1">
          <span className="block text-sm font-medium">מזהה הפוסט הקיים</span>
          <Input
            dir="ltr"
            value={postId}
            placeholder={platform === "instagram" ? "17922060720509319" : "1173078022564816_123456789"}
            onChange={(e) => setPostId(e.target.value)}
          />
        </label>
        <label className="space-y-1">
          <span className="block text-sm font-medium">ימי תוקף</span>
          <Input
            type="number"
            min={1}
            max={7}
            className="h-9 w-24"
            value={days}
            onChange={(e) => setDays(Math.min(7, Math.max(1, Number(e.target.value) || defaultDays)))}
          />
        </label>
      </div>
      <p className="text-xs text-muted-foreground">
        {platform === "instagram"
          ? "באינסטגרם המזהה הוא ה-media_id המספרי של הפוסט. הקוד שבקישור (למשל DhdFvptiHDf) הוא מזהה אחר ולא יתאים לתגובות."
          : "בפייסבוק המזהה הוא מזהה הפוסט המספרי, או בצורת pageid_postid."}
      </p>

      <div className="space-y-1.5">
        <span className="block text-sm font-medium">כתבה</span>
        <Input
          value={query}
          placeholder="חפש כתבה לפי כותרת, או בחר מהאחרונות"
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="max-h-44 space-y-1 overflow-y-auto">
          {searching && <p className="text-xs text-muted-foreground">מחפש…</p>}
          {!searching && articles.length === 0 && (
            <p className="text-xs text-muted-foreground">לא נמצאה כתבה עם הכותרת הזו.</p>
          )}
          {articles.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setArticle(item)}
              className={`block w-full rounded-lg border p-2 text-start text-sm ${
                article?.id === item.id ? "border-primary bg-primary/10" : ""
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>
        {article && <p className="text-xs text-muted-foreground">נבחרה: {article.title}</p>}
      </div>

      <Button onClick={create} disabled={saving} className="gap-2">
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
        צור כלל
      </Button>
    </div>
  );
};

export default AdminManualDmRule;
