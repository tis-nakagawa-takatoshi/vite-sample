import { useState } from "react";
import {
  FluentProvider,
  webLightTheme,
  Button,
  Input,
  Field,
  Card,
  Text,
} from "@fluentui/react-components";

function App() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleClick = () => {
    setMessage(`こんにちは、${name || "ゲスト"}さん！`);
  };

  return (
    <FluentProvider theme={webLightTheme}>
      <div
        style={{
          maxWidth: 600,
          margin: "50px auto",
          padding: 20,
        }}
      >
        <Card>
          <Text size={600} weight="semibold">
            Vite Sample Application
          </Text>

          <Text>
            React + TypeScript + Fluent UI v9
          </Text>

          <Field label="名前">
            <Input
              value={name}
              onChange={(_, data) => setName(data.value)}
              placeholder="名前を入力してください"
            />
          </Field>

          <Button
            appearance="primary"
            onClick={handleClick}
          >
            実行
          </Button>

          {message && (
            <Text weight="semibold">
              {message}
            </Text>
          )}
        </Card>
      </div>
    </FluentProvider>
  );
}

export default App;