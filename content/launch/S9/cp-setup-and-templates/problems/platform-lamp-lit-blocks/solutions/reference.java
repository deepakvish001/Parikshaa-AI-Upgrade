import java.io.*;
import java.util.*;

public class Main {
    // Return the number of lit patches after each press.
    static int[] litBlocks(int n, int[] presses) {
        HashSet<Integer> on = new HashSet<>();
        int patches = 0;
        int[] answers = new int[presses.length];
        for (int i = 0; i < presses.length; i++) {
            int x = presses[i];
            int joined = (on.contains(x - 1) ? 1 : 0) + (on.contains(x + 1) ? 1 : 0);
            if (on.contains(x)) {
                on.remove(x);
                patches += joined - 1;  // viz: off
            } else {
                on.add(x);
                patches += 1 - joined;  // viz: on
            }
            answers[i] = patches;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int q = in.nextInt();
            int[] presses = new int[q];
            for (int i = 0; i < q; i++) presses[i] = in.nextInt();
            for (int v : litBlocks(n, presses)) out.append(v).append(' ');
            out.append('\n');
        }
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
