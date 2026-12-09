package com.mylife.app.feature.more

import androidx.compose.animation.animateContentSize
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import android.content.Intent
import android.net.Uri
import androidx.compose.ui.platform.LocalContext
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue

private data class MoreMenuItem(
    val title: String,
    val description: String,
    val icon: ImageVector,
    val route: String
)

private data class MoreMenuSection(
    val title: String,
    val items: List<MoreMenuItem>
)

private val officialWebsiteGroups = listOf(
    OfficialWebsiteGroup(
        title = "Support",
        links = listOf(
            OfficialWebsiteLink("Frequently asked questions", "/faq"),
            OfficialWebsiteLink("Help center", "/help"),
            OfficialWebsiteLink("Support", "/support"),
            OfficialWebsiteLink("Contact", "/contact"),
            OfficialWebsiteLink("Send feedback", "/feedback"),
            OfficialWebsiteLink("Report an issue", "/report-issue")
        )
    ),

    OfficialWebsiteGroup(
        title = "Legal",
        links = listOf(
            OfficialWebsiteLink("Privacy policy", "/privacy-policy"),
            OfficialWebsiteLink("Terms of service", "/terms"),
            OfficialWebsiteLink("Data deletion", "/data-deletion"),
            OfficialWebsiteLink("Cookie policy", "/cookie-policy"),
            OfficialWebsiteLink("Disclaimer", "/disclaimer"),
            OfficialWebsiteLink("Licenses", "/licenses")
        )
    ),

    OfficialWebsiteGroup(
        title = "Product",
        links = listOf(
            OfficialWebsiteLink("All features", "/features"),
            OfficialWebsiteLink("Dashboard", "/features/dashboard"),
            OfficialWebsiteLink("Tasks", "/features/tasks"),
            OfficialWebsiteLink("Reminders", "/features/reminders"),
            OfficialWebsiteLink("Calendar", "/features/calendar"),
            OfficialWebsiteLink("Finance", "/features/finance"),
            OfficialWebsiteLink("Goals", "/features/goals"),
            OfficialWebsiteLink("Habits", "/features/habits"),
            OfficialWebsiteLink("Notes", "/features/notes"),
            OfficialWebsiteLink("Journal", "/features/journal"),
            OfficialWebsiteLink("Documents", "/features/documents"),
            OfficialWebsiteLink("Screenshots", "/screenshots"),
            OfficialWebsiteLink("Download MyLife", "/download")
        )
    ),

    OfficialWebsiteGroup(
        title = "Explore",
        links = listOf(
            OfficialWebsiteLink("About MyLife", "/about"),
            OfficialWebsiteLink("Project overview", "/project"),
            OfficialWebsiteLink("Developer", "/developer"),
            OfficialWebsiteLink("Technology", "/technology"),
            OfficialWebsiteLink("Architecture", "/architecture"),
            OfficialWebsiteLink("Development roadmap", "/roadmap"),
            OfficialWebsiteLink("Changelog", "/changelog"),
            OfficialWebsiteLink("Open source", "/open-source")
        )
    ),
)

private data class OfficialWebsiteLink(
    val title: String,
    val path: String
)

private data class OfficialWebsiteGroup(
    val title: String,
    val links: List<OfficialWebsiteLink>
)

private const val MYLIFE_WEBSITE =
    "https://my-life-android-mobile-app.vercel.app"

@Composable
fun MoreScreen(
    onNavigate: (String) -> Unit
) {
    val sections = listOf(
        MoreMenuSection(
            title = "Productivity",
            items = listOf(
                MoreMenuItem(
                    title = "Reminders",
                    description = "Never miss something important",
                    icon = Icons.Outlined.NotificationsActive,
                    route = "reminders"
                ),
                MoreMenuItem(
                    title = "Habits",
                    description = "Build better daily routines",
                    icon = Icons.Outlined.Repeat,
                    route = "habits"
                ),
                MoreMenuItem(
                    title = "Goals",
                    description = "Keep track of your progress",
                    icon = Icons.Outlined.Flag,
                    route = "goals"
                )
            )
        ),

        MoreMenuSection(
            title = "Personal management",
            items = listOf(
                MoreMenuItem(
                    title = "Notes",
                    description = "Capture your thoughts and ideas",
                    icon = Icons.Outlined.EditNote,
                    route = "notes"
                ),
                MoreMenuItem(
                    title = "Journal",
                    description = "Your personal daily journal",
                    icon = Icons.Outlined.MenuBook,
                    route = "journal"
                ),
                MoreMenuItem(
                    title = "Documents",
                    description = "Keep your important files together",
                    icon = Icons.Outlined.FolderOpen,
                    route = "documents"
                ),
                MoreMenuItem(
                    title = "Notifications",
                    description = "View your recent notifications",
                    icon = Icons.Outlined.Notifications,
                    route = "notifications"
                )
            )
        ),

        MoreMenuSection(
            title = "Account",
            items = listOf(
                MoreMenuItem(
                    title = "Profile",
                    description = "Manage your personal information",
                    icon = Icons.Outlined.AccountCircle,
                    route = "profile"
                ),
                MoreMenuItem(
                    title = "Settings",
                    description = "Customize your MyLife experience",
                    icon = Icons.Outlined.Settings,
                    route = "settings"
                )
            )
        )
    )

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(
            start = 18.dp,
            end = 18.dp,
            top = 8.dp,
            bottom = 24.dp
        ),
        verticalArrangement = Arrangement.spacedBy(21.dp)
    ) {
        item {
            Column(
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                Text(
                    text = "More",
                    style = MaterialTheme.typography.headlineMedium,
                    fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.onSurface
                )

                Text(
                    text = "Everything you need, all in one place.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }

        sections.forEach { section ->
            item {
                MoreSectionCard(
                    section = section,
                    onNavigate = onNavigate
                )
            }
        }

        item {
            OfficialWebsitesSection()
        }

        item {
            Text(
                text = "MyLife  •  Your personal space  •  All in One App",
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(top = 2.dp),
                style = MaterialTheme.typography.labelMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }
    }
}

@Composable
private fun MoreSectionCard(
    section: MoreMenuSection,
    onNavigate: (String) -> Unit
) {
    Column(
        verticalArrangement = Arrangement.spacedBy(9.dp)
    ) {
        Text(
            text = section.title,
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.SemiBold,
            color = MaterialTheme.colorScheme.onSurface
        )

        Card(
            modifier = Modifier
                .fillMaxWidth()
                .animateContentSize(),
            shape = RoundedCornerShape(20.dp),
            colors = CardDefaults.cardColors(
                containerColor = MaterialTheme.colorScheme.surfaceContainerLow
            ),
            elevation = CardDefaults.cardElevation(
                defaultElevation = 0.dp
            )
        ) {
            Column {
                section.items.forEachIndexed { index, item ->

                    MoreMenuRow(
                        item = item,
                        onClick = {
                            onNavigate(item.route)
                        }
                    )

                    if (index != section.items.lastIndex) {
                        HorizontalDivider(
                            modifier = Modifier.padding(start = 70.dp),
                            thickness = 0.7.dp,
                            color = MaterialTheme.colorScheme.outlineVariant
                                .copy(alpha = 0.45f)
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun MoreMenuRow(
    item: MoreMenuItem,
    onClick: () -> Unit
) {
    val interactionSource = remember {
        MutableInteractionSource()
    }

    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(
                interactionSource = interactionSource,
                indication = ripple(),
                onClick = onClick
            )
            .padding(
                horizontal = 14.dp,
                vertical = 13.dp
            ),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Surface(
            modifier = Modifier.size(44.dp),
            shape = RoundedCornerShape(14.dp),
            color = MaterialTheme.colorScheme.secondaryContainer
        ) {
            Box(
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = item.icon,
                    contentDescription = null,
                    modifier = Modifier.size(22.dp),
                    tint = MaterialTheme.colorScheme.onSecondaryContainer
                )
            }
        }

        Spacer(modifier = Modifier.width(13.dp))

        Column(
            modifier = Modifier.weight(1f),
            verticalArrangement = Arrangement.spacedBy(3.dp)
        ) {
            Text(
                text = item.title,
                style = MaterialTheme.typography.titleSmall,
                fontWeight = FontWeight.SemiBold,
                color = MaterialTheme.colorScheme.onSurface
            )

            Text(
                text = item.description,
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }

        Spacer(modifier = Modifier.width(8.dp))

        Icon(
            imageVector = Icons.Outlined.ChevronRight,
            contentDescription = "Open ${item.title}",
            tint = MaterialTheme.colorScheme.onSurfaceVariant,
            modifier = Modifier.size(21.dp)
        )
    }
}


@Composable
private fun OfficialWebsitesSection() {
    val context = LocalContext.current

    var selectedLink by remember {
        mutableStateOf<OfficialWebsiteLink?>(null)
    }

    Column(
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {

        // Section heading
        Column(
            verticalArrangement = Arrangement.spacedBy(5.dp)
        ) {
            Text(
                text = "Official Websites",
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.onSurface
            )

            Text(
                text = "Everything about MyLife, just one tap away.",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }

        // Intro banner
        Surface(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(22.dp),
            color = MaterialTheme.colorScheme.primaryContainer
                .copy(alpha = 0.55f)
        ) {
            Row(
                modifier = Modifier.padding(17.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                Surface(
                    modifier = Modifier.size(48.dp),
                    shape = RoundedCornerShape(16.dp),
                    color = MaterialTheme.colorScheme.primary
                ) {
                    Box(contentAlignment = Alignment.Center) {
                        Icon(
                            imageVector = Icons.Outlined.Language,
                            contentDescription = null,
                            tint = MaterialTheme.colorScheme.onPrimary,
                            modifier = Modifier.size(25.dp)
                        )
                    }
                }

                Column(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(3.dp)
                ) {
                    Text(
                        text = "MyLife on the Web",
                        style = MaterialTheme.typography.titleSmall,
                        fontWeight = FontWeight.Bold,
                        color = MaterialTheme.colorScheme.onSurface
                    )

                    Text(
                        text = "Discover features, updates, support and more.",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }
        }

        // Website category cards
        officialWebsiteGroups.forEach { group ->

            val categoryIcon = when (group.title) {
                "Product" -> Icons.Outlined.Apps
                "Explore" -> Icons.Outlined.Explore
                "Support" -> Icons.Outlined.HelpOutline
                "Legal" -> Icons.Outlined.Gavel
                else -> Icons.Outlined.Language
            }

            val categoryDescription = when (group.title) {
                "Product" -> "Explore everything MyLife offers"
                "Explore" -> "Learn more about our project"
                "Support" -> "We're here whenever you need help"
                "Legal" -> "Policies and important information"
                else -> "Explore official resources"
            }

            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .animateContentSize(),
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(
                    containerColor =
                        MaterialTheme.colorScheme.surfaceContainerLow
                ),
                elevation = CardDefaults.cardElevation(
                    defaultElevation = 0.dp
                )
            ) {
                Column {

                    // Category header
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(
                                horizontal = 16.dp,
                                vertical = 16.dp
                            ),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(13.dp)
                    ) {
                        Surface(
                            modifier = Modifier.size(44.dp),
                            shape = RoundedCornerShape(14.dp),
                            color = MaterialTheme.colorScheme.secondaryContainer
                        ) {
                            Box(contentAlignment = Alignment.Center) {
                                Icon(
                                    imageVector = categoryIcon,
                                    contentDescription = null,
                                    tint = MaterialTheme.colorScheme.onSecondaryContainer,
                                    modifier = Modifier.size(23.dp)
                                )
                            }
                        }

                        Column(
                            modifier = Modifier.weight(1f),
                            verticalArrangement = Arrangement.spacedBy(3.dp)
                        ) {
                            Text(
                                text = group.title,
                                style = MaterialTheme.typography.titleMedium,
                                fontWeight = FontWeight.Bold,
                                color = MaterialTheme.colorScheme.onSurface
                            )

                            Text(
                                text = categoryDescription,
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }

                        Surface(
                            shape = RoundedCornerShape(50.dp),
                            color = MaterialTheme.colorScheme.secondaryContainer
                        ) {
                            Text(
                                text = "${group.links.size}",
                                modifier = Modifier.padding(
                                    horizontal = 11.dp,
                                    vertical = 5.dp
                                ),
                                style = MaterialTheme.typography.labelMedium,
                                fontWeight = FontWeight.Bold,
                                color = MaterialTheme.colorScheme.onSecondaryContainer
                            )
                        }
                    }

                    HorizontalDivider(
                        color = MaterialTheme.colorScheme.outlineVariant
                            .copy(alpha = 0.45f)
                    )

                    // Website links
                    group.links.forEachIndexed { index, link ->

                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clickable(
                                    interactionSource = remember {
                                        MutableInteractionSource()
                                    },
                                    indication = ripple()
                                ) {
                                    selectedLink = link
                                }
                                .padding(
                                    horizontal = 18.dp,
                                    vertical = 14.dp
                                ),
                            verticalAlignment = Alignment.CenterVertically
                        ) {

                            Text(
                                text = link.title,
                                modifier = Modifier.weight(1f),
                                style = MaterialTheme.typography.bodyMedium,
                                fontWeight = FontWeight.Medium,
                                color = MaterialTheme.colorScheme.onSurface
                            )

                            Icon(
                                imageVector = Icons.Outlined.OpenInNew,
                                contentDescription = "Open ${link.title}",
                                tint = MaterialTheme.colorScheme.onSurfaceVariant,
                                modifier = Modifier.size(18.dp)
                            )
                        }

                        if (index != group.links.lastIndex) {
                            HorizontalDivider(
                                modifier = Modifier.padding(
                                    horizontal = 16.dp
                                ),
                                thickness = 0.6.dp,
                                color = MaterialTheme.colorScheme.outlineVariant
                                    .copy(alpha = 0.35f)
                            )
                        }
                    }
                }
            }
        }
    }

    // Website confirmation dialog
    selectedLink?.let { link ->

        AlertDialog(
            onDismissRequest = {
                selectedLink = null
            },

            icon = {
                Surface(
                    modifier = Modifier.size(58.dp),
                    shape = RoundedCornerShape(19.dp),
                    color = MaterialTheme.colorScheme.primaryContainer
                ) {
                    Box(contentAlignment = Alignment.Center) {
                        Icon(
                            imageVector = Icons.Outlined.OpenInNew,
                            contentDescription = null,
                            tint = MaterialTheme.colorScheme.primary,
                            modifier = Modifier.size(27.dp)
                        )
                    }
                }
            },

            title = {
                Text(
                    text = "Open Official Website?",
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.onSurface
                )
            },

            text = {
                Column(
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Text(
                        text = "You're about to leave the MyLife app and open this official website page.",
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )

                    // Selected website preview
                    Surface(
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(15.dp),
                        color = MaterialTheme.colorScheme.surfaceContainerHigh
                    ) {
                        Row(
                            modifier = Modifier.padding(13.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(11.dp)
                        ) {
                            Icon(
                                imageVector = Icons.Outlined.Language,
                                contentDescription = null,
                                tint = MaterialTheme.colorScheme.primary,
                                modifier = Modifier.size(23.dp)
                            )

                            Column(
                                modifier = Modifier.weight(1f),
                                verticalArrangement = Arrangement.spacedBy(3.dp)
                            ) {
                                Text(
                                    text = link.title,
                                    style = MaterialTheme.typography.titleSmall,
                                    fontWeight = FontWeight.SemiBold,
                                    color = MaterialTheme.colorScheme.onSurface
                                )

                                Text(
                                    text = "my-life-android-mobile-app.vercel.app",
                                    style = MaterialTheme.typography.labelSmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                        }
                    }

                    Text(
                        text = "The page will open in your default browser.",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            },

            confirmButton = {
                Button(
                    onClick = {
                        val url = MYLIFE_WEBSITE.trimEnd('/') + link.path

                        selectedLink = null

                        context.startActivity(
                            Intent(
                                Intent.ACTION_VIEW,
                                Uri.parse(url)
                            )
                        )
                    },
                    shape = RoundedCornerShape(13.dp)
                ) {
                    Text("Continue")
                    Spacer(modifier = Modifier.width(6.dp))
                    Icon(
                        imageVector = Icons.Outlined.OpenInNew,
                        contentDescription = null,
                        modifier = Modifier.size(17.dp)
                    )
                }
            },

            dismissButton = {
                TextButton(
                    onClick = {
                        selectedLink = null
                    }
                ) {
                    Text("Cancel")
                }
            },

            shape = RoundedCornerShape(26.dp),
            containerColor = MaterialTheme.colorScheme.surface,
            tonalElevation = 6.dp
        )
    }
}
