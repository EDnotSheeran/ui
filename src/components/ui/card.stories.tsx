import preview from "../../../.storybook/preview";
import { Button } from "./button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";

const meta = preview.meta({ component: Card, tags: ["ai-generated"] });

export const Default = meta.story({
  render: () => (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Project settings</CardTitle>
        <CardDescription>
          Manage the details for this workspace.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Changes are saved to your project.
        </p>
      </CardContent>
      <CardFooter>
        <Button>Save settings</Button>
      </CardFooter>
    </Card>
  ),
});

export const Compact = meta.story({
  render: () => (
    <Card className="w-full max-w-sm" size="sm">
      <CardHeader>
        <CardTitle>Storage</CardTitle>
        <CardDescription>
          82% of your workspace storage is in use.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full w-[82%] rounded-full bg-primary" />
        </div>
      </CardContent>
    </Card>
  ),
});
