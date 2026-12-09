package com.mylife.app.core.navigation

import com.mylife.app.R
import android.content.pm.PackageInfo
import android.os.Build
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.launch
import androidx.compose.foundation.Image
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource

private data class DrawerItem(
    val title: String,
    val route: String,
    val icon: ImageVector
)

private val drawerGroups = listOf(
    "OVERVIEW" to listOf(
        DrawerItem("Home", AppDestination.DASHBOARD, Icons.Outlined.Home),
        DrawerItem("Tasks", AppDestination.TASKS, Icons.Outlined.CheckCircle),
        DrawerItem("Calendar", AppDestination.CALENDAR, Icons.Outlined.CalendarMonth)
    ),
    "PRODUCTIVITY" to listOf(
        DrawerItem("Reminders", AppDestination.REMINDERS, Icons.Outlined.NotificationsNone),
        DrawerItem("Habits", AppDestination.HABITS, Icons.Outlined.TrackChanges),
        DrawerItem("Goals", AppDestination.GOALS, Icons.Outlined.Flag),
        DrawerItem("Notes", AppDestination.NOTES, Icons.Outlined.EditNote),
        DrawerItem("Journal", AppDestination.JOURNAL, Icons.Outlined.MenuBook)
    ),
    "MONEY & FILES" to listOf(
        DrawerItem("Finance", AppDestination.FINANCE, Icons.Outlined.AccountBalanceWallet),
        DrawerItem("Documents", AppDestination.DOCUMENTS, Icons.Outlined.FolderOpen)
    ),
    "ACCOUNT" to listOf(
        DrawerItem("Notifications", AppDestination.NOTIFICATIONS, Icons.Outlined.Notifications),
        DrawerItem("My Profile", AppDestination.PROFILE, Icons.Outlined.AccountCircle),
        DrawerItem("Devices", AppDestination.DEVICES, Icons.Outlined.Devices),
        DrawerItem("Security", AppDestination.SECURITY, Icons.Outlined.Security),
        DrawerItem("Settings", AppDestination.SETTINGS, Icons.Outlined.Settings)
    )
)

@Composable
fun MyLifeNavigationDrawer(
    currentRoute: String,
    onNavigate: (String) -> Unit,
    onLogout: () -> Unit,
    isLoggingOut: Boolean,
    userName: String = "MyLife member",
    userEmail: String = "View your profile",
    content: @Composable (onMenuClick: () -> Unit) -> Unit
) {
    val drawerState = rememberDrawerState(initialValue = DrawerValue.Closed)
    val scope = rememberCoroutineScope()
    var showLogoutDialog by remember { mutableStateOf(false) }

    val displayName = userName.trim().ifBlank { "MyLife member" }
    val displayEmail = userEmail.trim().ifBlank { "View your profile" }
    val initials = remember(displayName) {
        displayName.split(Regex("\\s+"))
            .filter { it.isNotBlank() }
            .take(2)
            .mapNotNull { it.firstOrNull()?.uppercaseChar() }
            .joinToString("")
            .ifBlank { "M" }
    }

    fun navigateTo(route: String) {
        scope.launch {
            drawerState.close()
            onNavigate(route)
        }
    }

    ModalNavigationDrawer(
        drawerState = drawerState,
        gesturesEnabled = !isLoggingOut,
        drawerContent = {
            ModalDrawerSheet(
                modifier = Modifier
                    .fillMaxHeight()
                    .width(320.dp),
                drawerContainerColor = MaterialTheme.colorScheme.surface,
                drawerShape = RoundedCornerShape(
                    topEnd = 30.dp,
                    bottomEnd = 30.dp
                )
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxHeight()
                        .padding(vertical = 10.dp)
                ) {
                    DrawerHeader(
                        userName = displayName,
                        userEmail = displayEmail,
                        initials = initials,
                        onProfileClick = { navigateTo(AppDestination.PROFILE) }
                    )

                    Spacer(Modifier.height(8.dp))

                    Column(
                        modifier = Modifier
                            .weight(1f)
                            .verticalScroll(rememberScrollState())
                            .padding(horizontal = 12.dp)
                    ) {
                        drawerGroups.forEach { (group, items) ->
                            Text(
                                text = group,
                                modifier = Modifier.padding(
                                    start = 14.dp,
                                    top = 18.dp,
                                    bottom = 8.dp
                                ),
                                style = MaterialTheme.typography.labelSmall,
                                color = MaterialTheme.colorScheme.primary,
                                fontWeight = FontWeight.Bold,
                                letterSpacing = 1.25.sp
                            )

                            items.forEach { item ->
                                val selected = currentRoute == item.route

                                NavigationDrawerItem(
                                    selected = selected,
                                    onClick = { navigateTo(item.route) },
                                    icon = {
                                        Icon(
                                            imageVector = item.icon,
                                            contentDescription = null,
                                            modifier = Modifier.size(21.dp)
                                        )
                                    },
                                    label = {
                                        Text(
                                            text = item.title,
                                            fontWeight = if (selected) {
                                                FontWeight.Bold
                                            } else {
                                                FontWeight.Medium
                                            },
                                            maxLines = 1,
                                            overflow = TextOverflow.Ellipsis
                                        )
                                    },
                                    badge = if (selected) {
                                        {
                                            Box(
                                                modifier = Modifier
                                                    .size(7.dp)
                                                    .clip(CircleShape)
                                                    .background(MaterialTheme.colorScheme.primary)
                                            )
                                        }
                                    } else {
                                        null
                                    },
                                    shape = RoundedCornerShape(15.dp),
                                    colors = NavigationDrawerItemDefaults.colors(
                                        selectedContainerColor =
                                            MaterialTheme.colorScheme.primaryContainer,
                                        selectedIconColor =
                                            MaterialTheme.colorScheme.onPrimaryContainer,
                                        selectedTextColor =
                                            MaterialTheme.colorScheme.onPrimaryContainer,
                                        unselectedIconColor =
                                            MaterialTheme.colorScheme.onSurfaceVariant,
                                        unselectedTextColor =
                                            MaterialTheme.colorScheme.onSurface
                                    ),
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .height(52.dp)
                                        .padding(vertical = 2.dp)
                                )
                            }
                        }

                        Spacer(Modifier.height(12.dp))
                    }

                    HorizontalDivider(
                        modifier = Modifier.padding(horizontal = 20.dp),
                        color = MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.7f)
                    )

                    DrawerFooter(
                        onLogoutClick = { showLogoutDialog = true }
                    )
                }
            }
        }
    ) {
        content {
            scope.launch {
                drawerState.open()
            }
        }
    }

    if (showLogoutDialog) {
        AlertDialog(
            onDismissRequest = {
                if (!isLoggingOut) showLogoutDialog = false
            },
            icon = {
                Surface(
                    shape = CircleShape,
                    color = MaterialTheme.colorScheme.errorContainer
                ) {
                    Icon(
                        imageVector = Icons.Outlined.Logout,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.error,
                        modifier = Modifier.padding(12.dp).size(24.dp)
                    )
                }
            },
            title = {
                Text("Sign out?", fontWeight = FontWeight.Bold)
            },
            text = {
                Text(
                    "Are you sure you want to sign out of MyLife? " +
                            "You'll need to log in again to access your account."
                )
            },
            confirmButton = {
                Button(
                    onClick = onLogout,
                    enabled = !isLoggingOut,
                    colors = ButtonDefaults.buttonColors(
                        containerColor = MaterialTheme.colorScheme.error
                    )
                ) {
                    if (isLoggingOut) {
                        CircularProgressIndicator(
                            modifier = Modifier.size(17.dp),
                            strokeWidth = 2.dp,
                            color = MaterialTheme.colorScheme.onError
                        )
                        Spacer(Modifier.width(9.dp))
                    }
                    Text(if (isLoggingOut) "Signing out..." else "Sign out")
                }
            },
            dismissButton = {
                TextButton(
                    onClick = { showLogoutDialog = false },
                    enabled = !isLoggingOut
                ) {
                    Text("Cancel")
                }
            },
            shape = RoundedCornerShape(26.dp)
        )
    }
}

@Composable
private fun DrawerHeader(
    userName: String,
    userEmail: String,
    initials: String,
    onProfileClick: () -> Unit
) {
    val colors = MaterialTheme.colorScheme

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 12.dp)
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(24.dp))
                .background(
                    Brush.linearGradient(
                        colors = listOf(
                            colors.primary,
                            colors.tertiary
                        )
                    )
                )
                .padding(horizontal = 18.dp, vertical = 20.dp)
        ) {
            Column {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(11.dp)
                ) {
                    Surface(
                        shape = RoundedCornerShape(14.dp),
                        color = colors.onPrimary.copy(alpha = 0.16f)
                    ) {
                        Image(
                            painter = painterResource(
                                id = R.drawable.mylife_logo
                            ),
                            contentDescription = "MyLife logo",
                            contentScale = ContentScale.Fit,
                            modifier = Modifier
                                .size(45.dp)
                                .clip(RoundedCornerShape(12.dp))
                        )
                    }

                    Column {
                        Text(
                            text = "MyLife",
                            style = MaterialTheme.typography.headlineSmall,
                            color = colors.onPrimary,
                            fontWeight = FontWeight.ExtraBold
                        )
                        Text(
                            text = "Your life, beautifully organized.",
                            style = MaterialTheme.typography.labelSmall,
                            color = colors.onPrimary.copy(alpha = 0.86f)
                        )
                    }
                }

                Spacer(Modifier.height(22.dp))

                Surface(
                    onClick = onProfileClick,
                    shape = RoundedCornerShape(18.dp),
                    color = colors.onPrimary.copy(alpha = 0.13f),
                    contentColor = colors.onPrimary
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(12.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(11.dp)
                    ) {
                        Box(
                            modifier = Modifier
                                .size(46.dp)
                                .clip(CircleShape)
                                .background(colors.surface),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = initials,
                                color = colors.primary,
                                style = MaterialTheme.typography.titleMedium,
                                fontWeight = FontWeight.Bold
                            )
                        }

                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = userName,
                                style = MaterialTheme.typography.titleSmall,
                                color = colors.onPrimary,
                                fontWeight = FontWeight.Bold,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                            Text(
                                text = userEmail,
                                style = MaterialTheme.typography.bodySmall,
                                color = colors.onPrimary.copy(alpha = 0.82f),
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }

                        Icon(
                            imageVector = Icons.Outlined.ChevronRight,
                            contentDescription = "Open profile",
                            tint = colors.onPrimary
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun DrawerFooter(
    onLogoutClick: () -> Unit
) {
    val context = LocalContext.current

    val packageInfo: PackageInfo? = remember {
        runCatching {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                context.packageManager.getPackageInfo(
                    context.packageName,
                    android.content.pm.PackageManager.PackageInfoFlags.of(0)
                )
            } else {
                @Suppress("DEPRECATION")
                context.packageManager.getPackageInfo(context.packageName, 0)
            }
        }.getOrNull()
    }

    val versionName = packageInfo?.versionName ?: "Unknown"
    val versionCode = packageInfo?.let {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            it.longVersionCode
        } else {
            @Suppress("DEPRECATION")
            it.versionCode.toLong()
        }
    } ?: 0L

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 12.dp)
    ) {
        OutlinedButton(
            onClick = onLogoutClick,
            modifier = Modifier
                .fillMaxWidth()
                .height(48.dp),
            shape = RoundedCornerShape(15.dp),
            colors = ButtonDefaults.outlinedButtonColors(
                contentColor = MaterialTheme.colorScheme.error
            ),
            border = ButtonDefaults.outlinedButtonBorder.copy(
                brush = Brush.linearGradient(
                    listOf(
                        MaterialTheme.colorScheme.error.copy(alpha = 0.65f),
                        MaterialTheme.colorScheme.error.copy(alpha = 0.25f)
                    )
                )
            )
        ) {
            Icon(Icons.Outlined.Logout, contentDescription = null)
            Spacer(Modifier.width(9.dp))
            Text("Sign out", fontWeight = FontWeight.SemiBold)
        }

        Spacer(Modifier.height(12.dp))

        Surface(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(15.dp),
            color = MaterialTheme.colorScheme.surfaceContainerLow
        ) {
            Column(
                modifier = Modifier.padding(horizontal = 13.dp, vertical = 11.dp),
                verticalArrangement = Arrangement.spacedBy(5.dp)
            ) {
                Text(
                    text = "MYLIFE APPLICATION",
                    style = MaterialTheme.typography.labelSmall,
                    fontWeight = FontWeight.Bold,
                    letterSpacing = 0.8.sp,
                    color = MaterialTheme.colorScheme.primary
                )
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text("Version", style = MaterialTheme.typography.bodySmall)
                    Text(
                        versionName,
                        style = MaterialTheme.typography.labelMedium,
                        fontWeight = FontWeight.Bold
                    )
                }
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text("Build", style = MaterialTheme.typography.bodySmall)
                    Text(
                        versionCode.toString(),
                        style = MaterialTheme.typography.labelMedium,
                        fontWeight = FontWeight.Bold
                    )
                }
            }
        }

        Spacer(Modifier.height(9.dp))

        Text(
            text = "Made with care  •  MyLife",
            modifier = Modifier.fillMaxWidth(),
            style = MaterialTheme.typography.labelSmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
            textAlign = TextAlign.Center
        )
    }
}
