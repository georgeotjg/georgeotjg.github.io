#!/usr/bin/env python3
"""Generate clean English figures from verified public-data outputs for /software."""
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

OUT_DIR = Path(__file__).resolve().parents[1] / "public" / "figs"

plt.rcParams.update({
    "font.family": "sans-serif",
    "font.sans-serif": ["Inter", "Noto Sans", "DejaVu Sans"],
    "axes.edgecolor": "#cfc4b2",
    "axes.linewidth": 0.9,
    "axes.titlesize": 10.5,
    "axes.titleweight": "semibold",
    "axes.labelsize": 9.2,
    "xtick.labelsize": 8.4,
    "ytick.labelsize": 8.4,
    "legend.fontsize": 8.3,
    "figure.facecolor": "#ffffff",
    "axes.facecolor": "#ffffff",
    "text.color": "#292520",
    "axes.labelcolor": "#3a322a",
    "xtick.color": "#52493f",
    "ytick.color": "#52493f",
})

TERRACOTTA = "#b03a22"
OCHRE = "#c9841a"
SLATE = "#3f5d73"
TEAL = "#2d6e62"
GRAY = "#9c9386"


def make_rainfall_qc():
    # Exact verified daily values (Aug 20 – Sep 5, 2026) from public IDEAM feeds & ERA5
    days = [
        "08-20", "08-21", "08-22", "08-23", "08-24", "08-25", "08-26", "08-27",
        "08-28", "08-29", "08-30", "08-31", "09-01", "09-02", "09-03", "09-04", "09-05",
    ]
    wis_raw =  [2.0,   8.5, 243.1, 167.8, 4.4,  0.0, 299.7, 0.0, 0.6,  0.0, 32.4,  0.0, 3.9, 124.8, 0.0, 34.4, 0.2]
    wis_corr = [2.0, 241.1,  10.5, 172.2, 0.0,  0.0, 299.7, 0.0, 0.6,  6.1, 26.3,  3.7, 0.2, 124.8, 0.0, 34.4, 0.2]
    soc_utc =  [1.0, 241.1,  10.5, 172.2, 0.0,  0.0, 152.2, 0.0, 0.6,  6.1, 26.3,  3.7, 0.2,  80.6, 0.0, 34.4, 0.2]
    era5 =     [14.3, 63.2,   3.8,  14.7, 2.4, 27.4,  32.8, 3.3, 5.2, 38.7,  5.9, 17.4, 1.1,  27.9, 2.5, 20.4, 1.4]
    yopal =    [0.0,   5.6,   0.5,  72.2, 0.1, 23.9,  67.2, 0.0, 0.0, 19.0,  5.1,  0.0, 0.1,  38.5, 0.0, 43.4, 0.0]

    x = np.arange(len(days))
    fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(7.4, 4.8), dpi=200, sharex=True, gridspec_kw={"height_ratios": [1.25, 0.9]})

    # Panel A: two IDEAM publications for the same station after UTC alignment
    w = 0.36
    ax1.bar(x - w / 2, wis_corr, width=w, color=SLATE, label="IDEAM feed A (UTC-aligned)")
    ax1.bar(x + w / 2, soc_utc, width=w, color=TERRACOTTA, label="IDEAM feed B (UTC-aligned)")
    ax1.plot(x, wis_raw, color=GRAY, linestyle="--", marker="o", markersize=3.2, linewidth=1.0, alpha=0.85, label="Feed A before UTC shift")

    # Highlight matched event (Aug 21) and incomplete-slot discrepancy (Aug 26, Sep 2)
    ax1.annotate("241.1 mm\nexact match after\nUTC alignment", xy=(1, 241.1), xytext=(2.4, 248),
                 fontsize=7.6, color="#292520",
                 arrowprops=dict(arrowstyle="->", color="#52493f", lw=0.85))
    ax1.annotate("Missing slots flagged\n(not zero-imputed)", xy=(6.18, 155), xytext=(7.5, 228),
                 fontsize=7.6, color=TERRACOTTA,
                 arrowprops=dict(arrowstyle="->", color=TERRACOTTA, lw=0.85))

    ax1.set_ylabel("Daily rainfall (mm)")
    ax1.set_ylim(0, 335)
    ax1.set_title("IDEAM station feed alignment & coverage audit (Trinidad, Casanare · Aug–Sep 2026)", loc="left", pad=8)
    ax1.grid(axis="y", color="#ece4d8", linewidth=0.7)
    ax1.set_axisbelow(True)
    ax1.spines["top"].set_visible(False)
    ax1.spines["right"].set_visible(False)
    ax1.legend(frameon=False, loc="upper right", ncol=1)

    # Panel B: independent regional context (ERA5 & nearby station)
    ax2.bar(x - w / 2, era5, width=w, color=TEAL, alpha=0.85, label="ERA5 reanalysis (282 mm total)")
    ax2.bar(x + w / 2, yopal, width=w, color=OCHRE, alpha=0.9, label="Nearby Yopal station (276 mm total)")
    ax2.set_ylabel("Reference (mm)")
    ax2.set_ylim(0, 88)
    ax2.grid(axis="y", color="#ece4d8", linewidth=0.7)
    ax2.set_axisbelow(True)
    ax2.spines["top"].set_visible(False)
    ax2.spines["right"].set_visible(False)
    ax2.legend(frameon=False, loc="upper right", ncol=2)
    ax2.set_xticks(x[::2])
    ax2.set_xticklabels(days[::2])
    ax2.set_xlabel("UTC date (2026)")

    fig.tight_layout(h_pad=1.0)
    out = OUT_DIR / "data_rainfall_qc.png"
    fig.savefig(out, dpi=200)
    plt.close(fig)
    print(f"Saved {out} ({out.stat().st_size} bytes)")


def make_hydraulic_uci():
    # Exact verified numbers from UCI 447 hydraulic test-bench diagnostics
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8.0, 4.35), dpi=200, gridspec_kw={"width_ratios": [1.15, 1.0]})

    # Panel A: Held-out severe cooler fault (cooler_pct = 3%, n_test = 480)
    models = ["Cycle mean\n+ temp.", "Intra-cycle\nwindows", "Windows\n+ temp.", "Recovery\nwindow + temp."]
    bal_acc = [66.5, 84.2, 85.6, 93.8]
    weak_rec = [9.4, 59.4, 59.4, 83.8]

    y = np.arange(len(models))
    h = 0.34
    ax1.barh(y + h / 2, bal_acc, height=h, color=SLATE, label="Balanced accuracy")
    ax1.barh(y - h / 2, weak_rec, height=h, color=TERRACOTTA, label="Weak-leakage recall")
    for i, (b, r) in enumerate(zip(bal_acc, weak_rec)):
        ax1.text(b + 1.5, i + h / 2, f"{b:.1f}%", va="center", fontsize=7.8, color=SLATE, fontweight="bold")
        ax1.text(r + 1.5, i - h / 2, f"{r:.1f}%", va="center", fontsize=7.8, color=TERRACOTTA, fontweight="bold")

    ax1.set_yticks(y)
    ax1.set_yticklabels(models)
    ax1.invert_yaxis()
    ax1.set_xlim(0, 114)
    ax1.set_xlabel("Score on unseen 3% cooler regime (%)")
    ax1.set_title("A. Thermal-shift generalization", loc="left", pad=24)
    ax1.grid(axis="x", color="#ece4d8", linewidth=0.7)
    ax1.set_axisbelow(True)
    ax1.spines["top"].set_visible(False)
    ax1.spines["right"].set_visible(False)
    ax1.legend(frameon=False, loc="lower left", bbox_to_anchor=(-0.02, 1.01), ncol=2, columnspacing=1.0, handletextpad=0.4)

    # Panel B: Validation split comparison (4-fault simultaneous diagnosis, 144 states)
    splits = ["Random\ncycle split", "Held-out\nload profiles", "Contiguous\ntime blocks"]
    pump = [99.3, 99.4, 96.5]
    accum = [97.7, 94.2, 26.2]
    joint = [97.2, 93.9, 26.2]

    xs = np.arange(len(splits))
    bw = 0.25
    ax2.bar(xs - bw, pump, width=bw, color=TEAL, label="Pump")
    ax2.bar(xs, accum, width=bw, color=OCHRE, label="Accumulator")
    ax2.bar(xs + bw, joint, width=bw, color=TERRACOTTA, label="All 4 exact")
    for i in range(len(splits)):
        ax2.text(i + bw, joint[i] + 2.2, f"{joint[i]:.1f}%", ha="center", fontsize=7.6, color=TERRACOTTA, fontweight="bold")

    ax2.set_xticks(xs)
    ax2.set_xticklabels(splits)
    ax2.set_ylim(0, 114)
    ax2.set_ylabel("Balanced accuracy / exact match (%)")
    ax2.set_title("B. Split sensitivity (UCI 447)", loc="left", pad=24)
    ax2.grid(axis="y", color="#ece4d8", linewidth=0.7)
    ax2.set_axisbelow(True)
    ax2.spines["top"].set_visible(False)
    ax2.spines["right"].set_visible(False)
    ax2.legend(frameon=False, loc="lower left", bbox_to_anchor=(-0.02, 1.01), ncol=3, columnspacing=0.8, handletextpad=0.4)

    fig.tight_layout(w_pad=1.6)
    out = OUT_DIR / "data_hydraulic_uci.png"
    fig.savefig(out, dpi=200)
    plt.close(fig)
    print(f"Saved {out} ({out.stat().st_size} bytes)")


if __name__ == "__main__":
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    make_rainfall_qc()
    make_hydraulic_uci()
