import java.io.*;
import java.util.*;

public class Main {
    // guest i: family f[i], minutes t[i], points per minute w[i]. Return the smallest total.
    static long leastGrumble(int[] f, int[] t, int[] w) {
        int n = f.length;
        List<List<Integer>> family = new ArrayList<>();
        for (int g = 0; g <= n; g++) family.add(new ArrayList<>());
        for (int i = 0; i < n; i++) family.get(f[i]).add(i);
        long[] minutes = new long[n + 1], points = new long[n + 1];
        List<Integer> blocks = new ArrayList<>();
        for (int g = 1; g <= n; g++) {
            if (family.get(g).isEmpty()) continue;
            family.get(g).sort((a, b) -> Integer.compare(t[a] * w[b], t[b] * w[a]));
            for (int i : family.get(g)) {
                minutes[g] += t[i];
                points[g] += w[i];
            }
            blocks.add(g);
        }
        blocks.sort((a, b) -> Long.compare(minutes[a] * points[b], minutes[b] * points[a]));
        long now = 0, total = 0;
        for (int g : blocks) {
            for (int i : family.get(g)) {  // viz: family
                now += t[i];
                total += w[i] * now;  // viz: guest
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] f = new int[n], t = new int[n], w = new int[n];
        for (int i = 0; i < n; i++) {
            f[i] = in.nextInt();
            t[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(leastGrumble(f, t, w));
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
