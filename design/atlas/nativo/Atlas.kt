package io.rkaos.atlas

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.toggleable
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp

@Composable
fun AtlasEmpty(title: String, message: String, retry: () -> Unit) {
    Column(Modifier.fillMaxWidth().padding(24.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text(title, style = MaterialTheme.typography.headlineSmall)
        Text(message)
        Button(onClick = retry, modifier = Modifier.heightIn(min = 48.dp)) {
            Text("Tentar novamente")
        }
    }
}

@Composable
fun AtlasToggle(label: String, checked: Boolean, change: (Boolean) -> Unit) {
    Row(
        Modifier.fillMaxWidth().heightIn(min = 56.dp)
            .toggleable(checked, role = Role.Switch, onValueChange = change)
            .padding(horizontal = 16.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Text(label, Modifier.weight(1f))
        Switch(checked = checked, onCheckedChange = null)
    }
}

@Composable
fun AtlasComposer(busy: Boolean, send: (String) -> Unit) {
    var draft by rememberSaveable { mutableStateOf("") }
    Column(Modifier.fillMaxWidth().imePadding().padding(16.dp)) {
        OutlinedTextField(
            draft, { draft = it }, enabled = !busy,
            label = { Text("Rascunho") }, maxLines = 6, modifier = Modifier.fillMaxWidth()
        )
        Button(enabled = draft.isNotBlank() && !busy, onClick = { send(draft.trim()) }) {
            Text(if (busy) "Enviando…" else "Enviar")
        }
        TextButton(enabled = !busy, onClick = { draft = "" }) { Text("Limpar") }
    }
}

@Composable
fun AtlasAdaptive(master: @Composable () -> Unit, detail: @Composable () -> Unit) {
    BoxWithConstraints(Modifier.fillMaxWidth()) {
        if (maxWidth >= 720.dp) {
            Row(horizontalArrangement = Arrangement.spacedBy(24.dp)) {
                Box(Modifier.weight(1f)) { master() }
                Box(Modifier.weight(2f)) { detail() }
            }
        } else {
            Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
                master()
                detail()
            }
        }
    }
}
