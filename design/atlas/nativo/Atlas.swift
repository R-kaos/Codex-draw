import SwiftUI

public struct AtlasEmpty: View {
    let title: String
    let message: String
    let retry: () -> Void
    public init(_ title: String, message: String, retry: @escaping () -> Void) {
        self.title = title
        self.message = message
        self.retry = retry
    }
    public var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            Text(title).font(.title2.bold()).accessibilityAddTraits(.isHeader)
            Text(message)
            Button("Tentar novamente", action: retry).buttonStyle(.borderedProminent)
        }.padding()
    }
}

public struct AtlasToggle: View {
    let title: String
    @Binding var checked: Bool
    public init(_ title: String, checked: Binding<Bool>) {
        self.title = title
        self._checked = checked
    }
    public var body: some View {
        Toggle(title, isOn: $checked).frame(minHeight: 48).padding(.horizontal)
    }
}

public struct AtlasComposer: View {
    @Binding var draft: String
    let busy: Bool
    let send: (String) -> Void
    public init(draft: Binding<String>, busy: Bool, send: @escaping (String) -> Void) {
        self._draft = draft
        self.busy = busy
        self.send = send
    }
    public var body: some View {
        let clean = draft.trimmingCharacters(in: .whitespacesAndNewlines)
        VStack(alignment: .leading) {
            TextField("Rascunho", text: $draft, axis: .vertical)
                .lineLimit(1...6).textFieldStyle(.roundedBorder)
            HStack {
                Button(busy ? "Enviando…" : "Enviar") { send(clean) }
                    .buttonStyle(.borderedProminent).disabled(clean.isEmpty)
                Button("Limpar") { draft = "" }
            }
        }.disabled(busy).padding()
    }
}

public struct AtlasAdaptive<Master: View, Detail: View>: View {
    @Environment(\.horizontalSizeClass) private var size
    private let master: Master
    private let detail: Detail
    public init(@ViewBuilder master: () -> Master, @ViewBuilder detail: () -> Detail) {
        self.master = master()
        self.detail = detail()
    }
    public var body: some View {
        let layout = size == .regular
            ? AnyLayout(HStackLayout(alignment: .top, spacing: 24))
            : AnyLayout(VStackLayout(alignment: .leading, spacing: 16))
        layout { master; detail }
    }
}
