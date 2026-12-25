import java.io.*;
import java.util.*;

public class Main {
    static long solvePair(long d1, long len1, long d2, long len2) {
        long g = len1, rest = len2, x0 = 1, x1 = 0;
        while (rest != 0) {
            long k = g / rest, t = g - k * rest;
            g = rest;
            rest = t;
            t = x0 - k * x1;
            x0 = x1;
            x1 = t;
        }
        if ((d2 - d1) % g != 0) return -1;
        long step = len2 / g;
        long k = (d2 - d1) / g % step * (x0 % step) % step;
        if (k < 0) k += step;
        return d1 + len1 * k;
    }

    // p is 1-indexed; asks[j] is {a, x, b, y}. Return the nights.
    static long[] meetingNights(int n, int[] p, int[][] asks) {
        int[] cycle = new int[n + 1];
        int[] place = new int[n + 1];
        int[] size = new int[n + 1];
        int number = 0;
        for (int start = 1; start <= n; start++) {
            if (cycle[start] != 0) continue;
            number++;
            int length = 0;
            for (int at = start; cycle[at] == 0; at = p[at]) {
                cycle[at] = number;
                place[at] = length;  // viz: walk
                length++;
            }
            size[number] = length;
        }
        long[] answers = new long[asks.length];
        for (int j = 0; j < asks.length; j++) {
            int a = asks[j][0], x = asks[j][1], b = asks[j][2], y = asks[j][3];
            if (cycle[a] != cycle[x] || cycle[b] != cycle[y]) {
                answers[j] = -1;
                continue;
            }
            int len1 = size[cycle[a]], len2 = size[cycle[b]];
            answers[j] = solvePair((place[x] - place[a] + len1) % len1, len1, (place[y] - place[b] + len2) % len2, len2);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        int[][] asks = new int[q][4];
        for (int[] ask : asks)
            for (int k = 0; k < 4; k++) ask[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long t : meetingNights(n, p, asks)) out.append(t).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
